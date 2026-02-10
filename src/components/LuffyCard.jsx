import luffy from "../assets/luffy.jpeg";

export default function LuffyCard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('/ocean.png')] bg-cover bg-center">

      <div className="bg-yellow-100/90 backdrop-blur-md p-6 rounded-xl shadow-2xl w-96 text-center border-4 border-black">

        <img
          src={luffy}
          alt="Luffy"
          className="w-48 h-48 mx-auto object-cover rounded-md border-4 border-black"
        />

        <h1 className="text-3xl font-extrabold mt-4">Monkey D. Luffy</h1>
        <p className="text-red-700 font-bold">Captain of Straw Hat Pirates</p>

        <p className="text-xl font-bold mt-2">
          💰 Bounty: 3,000,000,000 Berries
        </p>

        <button className="mt-4 px-6 py-2 bg-red-600 text-white font-bold rounded hover:bg-black transition">
          Join Crew
        </button>
      </div>

    </div>
  );
}
