import auth from '@react-native-firebase/auth';

const signup = async (email, password, displayName) => {
  if (!email || !password) {
    throw new Error('Email and password are required');
  }
  const userCredential = await auth().createUserWithEmailAndPassword(email, password);
  if (displayName) {
    await userCredential.user.updateProfile({ displayName });
  }
  return userCredential.user;
};

const login = async (email, password) => {
  if (!email || !password) {
    throw new Error('Email and password are required');
  }
  const userCredential = await auth().signInWithEmailAndPassword(email, password);
  return userCredential.user;
};

const logout = async () => {
  await auth().signOut();
};

const resetPassword = async (email) => {
  if (!email) {
    throw new Error('Email is required');
  }
  await auth().sendPasswordResetEmail(email);
};

const updateProfile = async (displayName) => {
  const user = auth().currentUser;
  if (!user) {
    throw new Error('No authenticated user');
  }
  await user.updateProfile({ displayName });
};

export default {
  signup,
  login,
  logout,
  resetPassword,
  updateProfile,
};
