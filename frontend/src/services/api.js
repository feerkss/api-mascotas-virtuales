const BASE_URL = "http://localhost:3000/pets";

export const getPets = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

export const createPet = async (pet) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(pet),
  });
  return res.json();
};

export const deletePet = async (id) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
};

export const updatePet = async (id, pet) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(pet),
  });
  return res.json();
};