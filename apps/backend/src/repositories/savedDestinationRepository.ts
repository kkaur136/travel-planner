import prisma from "../lib/prisma";

// Get all saved destinations for the logged-in user
export const getAllSavedDestinations = async (userId: number) => {
  return prisma.savedDestination.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

// Get one saved destination
export const getSavedDestinationById = async (
  id: number,
  userId: number
) => {
  return prisma.savedDestination.findFirst({
    where: { id, userId },
  });
};

// Create a new saved destination
export const createSavedDestination = async (
  data: {
    name: string;
    location: string;
    lastVisited: string;
    rating: string;
    note: string;
  },
  userId: number
) => {
  return prisma.savedDestination.create({
    data: { ...data, userId },
  });
};

// Update a saved destination
export const updateSavedDestination = async (
  id: number,
  data: Partial<{
    name: string;
    location: string;
    lastVisited: string;
    rating: string;
    note: string;
  }>,
  userId: number
) => {
  return prisma.savedDestination.update({
    where: { id, userId },
    data,
  });
};

// Delete a saved destination
export const deleteSavedDestination = async (
  id: number,
  userId: number
) => {
  return prisma.savedDestination.delete({
    where: { id, userId },
  });
};