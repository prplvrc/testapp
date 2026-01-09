import Image from "next/image";

export default function Home() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center">
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden blur-xs opacity-90">
        <img src="images/cvsubacoor.jpg" alt="cvsubacoor" />
        <div className="absolute top-0 left-0 w-full h-full bg-green-900/50 mix-blend-multiply"></div>
      </div>
      <div className="flex flex-col items-center mt-60">
        <h1 className="font-poppins text-5xl font-medium text-white text-center">WELCOME TO OUR UPCOMING EVENTS!</h1>
        <h3 className="font-poppins text-lg font-thin mt-2 text-white text-center">Register Now and Join the Fun!</h3>
        <a href="/events" className="mt-4 px-4 py-2 bg-green-600 text-white rounded">View Events</a>
      </div>
    </div>
  );
}
