import getJokeAxios from "@/utils/getJokeAxios";

export default async function RandJoke() {
  const joke = await getJokeAxios();
  return <div className="mt-5">{joke.data.value}</div>;
}
