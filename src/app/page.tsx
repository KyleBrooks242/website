import { ExclamationTriangleIcon } from "@heroicons/react/20/solid";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] justify-items-center p-8 pb-20 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">

        {/* Add a disclaimer banner */}
        <div role="alert" className="flex flex-row alert justify-center">
          <ExclamationTriangleIcon className="w-4 h-4 mr-1"/>
          <p>Construction in Progress</p>
          <ExclamationTriangleIcon className="w-4 h-4 mr-1"/>
        </div>

        <h1 className='h1'>Welcome!</h1>
        <p>
          This page is my 'sandbox' for playing around with whatever happens to catch my interest. As such, it might often be broken. Please feel free to poke around!
        </p>

        <p>Check out my blog to follow the construction progress of the site</p>
      </main>
    </div>
  );
}
