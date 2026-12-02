export default async function getJoke() {
  const res = await fetch('https://api.chucknorris.io/jokes/random', {
    next: {
      tags: ['get-joke']
    }
  });

  if (!res.ok) {
    throw new Error('Fetch Error');
  } 

  return res.json();
}