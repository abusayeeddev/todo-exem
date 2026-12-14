
import { useState } from "react";
import Button from "../Common/Button";
import Input from "../Common/Input";

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@example.com",
    company: "Northstar",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    orders: true,
    updates: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#20231f]">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account and preferences.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="rounded-xl border border-[#e8ebe6] bg-white p-6">
          <h3 className="font-semibold text-[#20231f]">Profile information</h3>
          <p className="mt-1 text-sm text-gray-400">
            Update your personal details.
          </p>

          <div className="mt-6 space-y-5">
            <Input
              label="Full name"
              name="name"
              value={profile.name}
              onChange={handleChange}
            />

            <Input
              label="Email address"
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
            />

            <Input
              label="Company name"
              name="company"
              value={profile.company}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="rounded-xl border border-[#e8ebe6] bg-white p-6">
          <h3 className="font-semibold text-[#20231f]">Notifications</h3>
          <p className="mt-1 text-sm text-gray-400">
            Choose which notifications you want to receive.
          </p>

          <div className="mt-6 space-y-5">
            {[
              { key: "email", label: "Email notifications" },
              { key: "orders", label: "New order notifications" },
              { key: "updates", label: "Product updates" },
            ].map((item) => (
              <label key={item.key} className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-gray-600">
                  {item.label}
                </span>

                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={(e) =>
                    setNotifications((previous) => ({
                      ...previous,
                      [item.key]: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#526b55]"
                />
              </label>
            ))}
          </div>
        </div>

        <Button type="submit">Save changes</Button>
      </form>
    </div>
  );
};

export default Settings;
