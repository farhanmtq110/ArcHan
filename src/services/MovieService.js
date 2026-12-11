const BASE_URL = 'https://api.tvmaze.com';

export async function fetchAllShows() {
  const response = await fetch(`${BASE_URL}/shows`);
  if (!response.ok) {
    throw new Error('Gagal mengambil daftar film/serial dari API.');
  }
  return response.json();
}

export async function fetchShowById(id) {
  const response = await fetch(`${BASE_URL}/shows/${id}`);
  if (!response.ok) {
    throw new Error('Detail film/serial tidak ditemukan.');
  }
  return response.json();
}