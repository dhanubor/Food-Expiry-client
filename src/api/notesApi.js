export const mynotesPromise = (email, accessToken) => {
  return fetch(`http://localhost:3000/notes?email=${email}`, {
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  }).then((res) => res.json())
}
