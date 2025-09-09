import {
  SignInButton,
  SignedOut,
  SignedIn,
  UserButton,
  OrganizationSwitcher,
} from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <header className="flex justify-between items-center p-4 bg-gray-100">
        <h3 className="text-xl font-bold">My Cool App</h3>
        <div className="flex items-center gap-4">
          
            <OrganizationSwitcher />
            <UserButton />
        </div>
      </header>
      <main className="p-8">
       
          <h1 className="text-2xl mb-4">Welcome to your dashboard!</h1>
          <p className="mb-4">This is where your authenticated app content would go.</p>
          <Link 
            href="/dashboard" 
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Go to Dashboard
          </Link>
      </main>
    </>
  );
}
