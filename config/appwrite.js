console.log("ENV ENDPOINT:", process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT);
export const appwriteConfig = {
  databaseId: process.env.APPWRITE_DATABASE_ID,
  usersTableId: process.env.APPWRITE_USERS_TABLE_ID,
  projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID,
  endpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT,
  appwriteKey: process.env.NEXT_APPWRITE_KEY,
};

// export const appwriteConfig = {
//   databaseId: process.env.APPWRITE_DATABASE_ID,
//   usersCollectionId: process.env.APPWRITE_USERS_COLLECTION_ID,
//   projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID,
//   endpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT,
//   appwriteKey: process.env.NEXT_APPWRITE_KEY,
// };