export const mynotesPromise = (email, accessToken) => {
  return fetch(`https://food-expiry.vercel.app/notes?email=${email}`, {
    headers: {
      authorization: `Bearer ${accessToken}`,
    },
  }).then((res) => res.json())
}
