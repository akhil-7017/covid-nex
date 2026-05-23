import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  User, 
  signInWithPopup, 
  signOut, 
  GoogleAuthProvider, 
  onAuthStateChanged 
} from "firebase/auth";
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  collection, 
  serverTimestamp,
  getDocFromServer
} from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "../lib/firebase";
import { UserProfile } from "../types";

interface FirebaseContextType {
  currentUser: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  adminUsers: UserProfile[];
  adminLoading: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfileName: (newName: string) => Promise<void>;
  changeUserRole: (userId: string, newRole: "user" | "admin") => Promise<void>;
  deleteUserByAdmin: (userId: string) => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [adminUsers, setAdminUsers] = useState<UserProfile[]>([]);
  const [adminLoading, setAdminLoading] = useState<boolean>(false);

  // Validate connection block when app boots (mandated by the Firebase Integration skill)
  useEffect(() => {
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, "test", "connection"));
      } catch (error) {
        if (error instanceof Error && error.message.includes("the client is offline")) {
          console.warn("Firebase client reports being offline.");
        }
      }
    }
    testConnection();
  }, []);

  // Listen to Auth State Changes
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (!user) {
        setUserProfile(null);
        setAdminUsers([]);
        setLoading(false);
        return;
      }

      // Check and fetch user profile
      const userDocRef = doc(db, "users", user.uid);
      try {
        const userDocSnap = await getDoc(userDocRef);
        
        if (!userDocSnap.exists()) {
          // Determine if the user is the bootstrapped admin
          const isBootstrappedAdmin = user.email === "akhil.01.11.2005@gmail.com";
          
          const newProfile: UserProfile = {
            userId: user.uid,
            email: user.email || "",
            name: user.displayName || "Patient Partner",
            role: isBootstrappedAdmin ? "admin" : "user",
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          };

          await setDoc(userDocRef, newProfile);
        }
      } catch (error) {
        // Log but do not crash the initialization block
        console.error("Error setting/checking user profile doc:", error);
      }

      // Live Snapshot listener for user profile tracking
      const unsubscribeProfile = onSnapshot(
        userDocRef,
        (snapshot) => {
          if (snapshot.exists()) {
            setUserProfile(snapshot.data() as UserProfile);
          } else {
            setUserProfile(null);
          }
          setLoading(false);
        },
        (error) => {
          handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
          setLoading(false);
        }
      );

      return () => unsubscribeProfile();
    });

    return () => unsubscribeAuth();
  }, []);

  // Live Snapshot listener for Admin Users listing
  useEffect(() => {
    if (!currentUser || userProfile?.role !== "admin") {
      setAdminUsers([]);
      return;
    }

    setAdminLoading(true);
    const usersCollectionRef = collection(db, "users");
    
    const unsubscribeAdminList = onSnapshot(
      usersCollectionRef,
      (snapshot) => {
        const usersList: UserProfile[] = [];
        snapshot.forEach((userDoc) => {
          usersList.push(userDoc.data() as UserProfile);
        });
        setAdminUsers(usersList);
        setAdminLoading(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, "users");
        setAdminLoading(false);
      }
    );

    return () => unsubscribeAdminList();
  }, [currentUser, userProfile]);

  // Auth helper methods
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      console.error("Authentication popup aborted or error response found:", err);
      throw err;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err: any) {
      console.error("Signout fail:", err);
    }
  };

  const updateProfileName = async (newName: string) => {
    if (!currentUser) return;
    const userDocRef = doc(db, "users", currentUser.uid);
    try {
      await updateDoc(userDocRef, {
        name: newName,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${currentUser.uid}`);
    }
  };

  const changeUserRole = async (userId: string, newRole: "user" | "admin") => {
    if (userProfile?.role !== "admin") {
      throw new Error("Unauthorized privilege action.");
    }
    const targetUserRef = doc(db, "users", userId);
    try {
      await updateDoc(targetUserRef, {
        role: newRole,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${userId}`);
    }
  };

  const deleteUserByAdmin = async (userId: string) => {
    if (userProfile?.role !== "admin") {
      throw new Error("Unauthorized privilege action.");
    }
    const targetUserRef = doc(db, "users", userId);
    try {
      await deleteDoc(targetUserRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${userId}`);
    }
  };

  return (
    <FirebaseContext.Provider
      value={{
        currentUser,
        userProfile,
        loading,
        adminUsers,
        adminLoading,
        loginWithGoogle,
        logout,
        updateProfileName,
        changeUserRole,
        deleteUserByAdmin
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error("useFirebase must be used inside associated FirebaseProvider wrapper.");
  }
  return context;
}
