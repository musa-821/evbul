const API_URL = "http://localhost:3001";

// Get approved properties
export async function getProperties(listingType) {
  const url = new URL(`${API_URL}/properties`);

  url.searchParams.set("status", "approved");

  if (listingType) {
    url.searchParams.set("listingType", listingType);
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Could not fetch properties");
  }

  return response.json();
}

// Submit a new property
export async function addProperty(property) {
  const response = await fetch(`${API_URL}/properties`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(property),
  });

  if (!response.ok) {
    throw new Error("Could not submit property");
  }

  return response.json();
}

// Submit a housing request
export async function addHousingRequest(request) {
  const response = await fetch(`${API_URL}/housingRequests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Could not submit housing request");
  }

  return response.json();
}

// Submit a contact enquiry
export async function addContact(contact) {
  const response = await fetch(`${API_URL}/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contact),
  });

  if (!response.ok) {
    throw new Error("Could not submit contact enquiry");
  }

  return response.json();
}
