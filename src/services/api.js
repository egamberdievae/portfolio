// Backend API bilan aloqa qilish uchun service

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Xabar yuborish
export const sendMessage = async (messageData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(messageData),
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

    return await response.json();
  } catch (error) {
    console.error("API error:", error);
    throw error;
  }
};

// Loyihalarni olish
export const getProjects = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/projects`);

    if (!response.ok) {
      throw new Error("Server error");
    }

    return await response.json();
  } catch (error) {
    console.error("API error:", error);
    throw error;
  }
};

// Ma'lumotlarni yangilash
export const updateProfile = async (profileData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(profileData),
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

    return await response.json();
  } catch (error) {
    console.error("API error:", error);
    throw error;
  }
};
