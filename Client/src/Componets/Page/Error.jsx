
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Error = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8f6] px-5">
      <div className="max-w-md text-center">
        <p className="text-8xl font-bold tracking-tight text-[#526b55]">
          404
        </p>

        <h1 className="mt-5 text-2xl font-bold text-[#20231f]">
          Page not found
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Sorry, the page you are looking for doesn't exist or may have been moved.
        </p>

        <Link
          to="/"
          className="mx-auto mt-7 inline-flex items-center gap-2 rounded-lg bg-[#526b55] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#405743]"
        >
          <ArrowLeft size={17} />
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default Error;
