import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col md:flex-row h-screen">
      {/* Left Section */}
      <div className="flex-1 flex flex-col justify-center items-center bg-white p-6 md:p-10 text-center md:text-left">
        <div className="mb-4 md:mb-6">
          <span className="text-pink-600 font-bold text-2xl md:text-3xl">★ Logo</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">
          Your Perfect Getaway, <br className="hidden md:block" /> Made Simple.
        </h1>
        <p className="text-gray-600 max-w-md text-sm md:text-base">
          Discover unique homes, manage your listings, or oversee the platform.
          Home Away provides tailored experiences for Guests, Hosts, and
          SuperAdmins, ensuring a seamless journey from search to stay.
        </p>
      </div>

      {/* Right Section with Image + Card */}
      <div
        className="flex-1 flex items-center justify-center bg-cover bg-center min-h-[50vh] md:min-h-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <Card className="w-[90%] max-w-sm bg-white/95 shadow-xl rounded-2xl m-4">
          <CardHeader>
            <CardTitle className="text-center text-lg md:text-xl font-bold">
              Choose Your Role
            </CardTitle>
            <p className="text-center text-sm text-gray-500">
              Select your role to log in or register.
            </p>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Link href="/login?role=guest" className="w-full">
              <Button className="bg-pink-500 hover:bg-pink-600 text-white w-full">
                Log In as Guest
              </Button>
            </Link>

            <Link href="/login?role=host" className="w-full">
              <Button className="bg-pink-500 hover:bg-pink-600 text-white w-full">
                Log In as Host
              </Button>
            </Link>

            <Link href="/login?role=admin" className="w-full">
              <Button className="bg-pink-500 hover:bg-pink-600 text-white w-full">
                Log In as SuperAdmin
              </Button>
            </Link>

            <p className="text-center text-sm mt-2">
              New to Home Away?{" "}
              <Link href="/register" className="text-pink-600 hover:underline">
                Register Now
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
