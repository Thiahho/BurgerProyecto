import React from "react";
import { useCatalog } from "../../hooks/useCatalog";
import { Link } from "react-router-dom";

const Dashboard: React.FC = () => {
  const { products, categories, businessInfo, isLoading } = useCatalog();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Welcome to the admin panel{businessInfo?.name ? ` for ${businessInfo.name}` : ''}.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-700">
            Total Products
          </h2>
          <p className="text-4xl font-bold text-primary mt-2">
            {products.length}
          </p>
          <Link
            to="/admin/products"
            className="text-sm text-blue-500 hover:underline mt-4 block"
          >
            Manage Products
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-700">
            Total Categories
          </h2>
          <p className="text-4xl font-bold text-accent mt-2">
            {categories.length}
          </p>
          <Link
            to="/admin/categories"
            className="text-sm text-blue-500 hover:underline mt-4 block"
          >
            Manage Categories
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-700">Site Settings</h2>
          <p className="text-gray-600 mt-2">
            Manage your business hours, contact info, and banner.
          </p>
          <Link
            to="/admin/settings"
            className="text-sm text-blue-500 hover:underline mt-4 block"
          >
            Update Settings
          </Link>
        </div>
      </div>
      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-700">
          Quick Start Guide
        </h2>
        <p className="mt-4 text-gray-600">
          This is a lightweight, frontend-only catalog application. All data you
          modify here is stored in your browser's memory and will reset when you
          refresh the page. This demo is designed to showcase the user interface
          and AI-powered features.
        </p>
        <p className="mt-2 text-gray-600">
          To make your changes permanent, this frontend would need to be
          connected to a backend server and a database (like the ASP.NET Core
          application you originally requested).
        </p>
        <p className="mt-2 font-semibold text-gray-700">How to customize:</p>
        <ul className="list-disc list-inside mt-2 text-gray-600">
          <li>
            Go to{" "}
            <Link
              to="/admin/products"
              className="text-blue-500 hover:underline"
            >
              Products
            </Link>{" "}
            to add, edit, or delete items. Try the "Generate with AI" button for
            descriptions!
          </li>
          <li>
            Use the{" "}
            <Link
              to="/admin/categories"
              className="text-blue-500 hover:underline"
            >
              Categories
            </Link>{" "}
            section to organize your products.
          </li>
          <li>
            Update your business information in{" "}
            <Link
              to="/admin/settings"
              className="text-blue-500 hover:underline"
            >
              Site Settings
            </Link>
            .
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
