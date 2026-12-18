import prisma from "../lib/prisma";

export const getAllDestinations = async (userId: number) => {
  return prisma.destination.findMany({
    where: { userId },
  });
};

export const getDestinationById = async (
  id: number,
  userId: number
) => {
  return prisma.destination.findUnique({
    where: { id, userId },
  });
};

export const createDestination = async (
  city: string,
  country: string,
  userId: number
) => {
  return prisma.destination.create({
    data: { city, country, userId },
  });
};

export const updateDestination = async (
  id: number,
  city: string,
  country: string,
  userId: number
) => {
  return prisma.destination.update({
    where: { id, userId },
    data: { city, country },
  });
};

export const deleteDestination = async (
  id: number,
  userId: number
) => {
  return prisma.destination.delete({
    where: { id, userId },
  });
};