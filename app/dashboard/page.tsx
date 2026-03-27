import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getProfile } from "@/actions/profile";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const profile = await getProfile();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome, Dr. {profile?.firstName ?? session?.user?.name ?? "Doctor"} 👋
        </h1>
        <p className="text-gray-500 mt-1">Here is your dashboard overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Profile Status</h2>
          {profile ? (
            <div className="space-y-1 text-sm text-gray-600">
              <p><span className="font-medium">Name:</span> {profile.firstName} {profile.lastName}</p>
              <p><span className="font-medium">Specialty:</span> {profile.specialty}</p>
              <p>
                <span className="font-medium">Document:</span>{" "}
                {profile.documentUrl ? (
                  <a href={profile.documentUrl} target="_blank" className="text-blue-600 hover:underline">
                    View PDF ↗
                  </a>
                ) : (
                  <span className="text-orange-500">Not uploaded</span>
                )}
              </p>
            </div>
          ) : (
            <p className="text-orange-500 text-sm">Profile not set up yet.</p>
          )}
          <Link
            href="/dashboard/profile"
            className="inline-block mt-4 text-sm text-blue-600 font-medium hover:underline"
          >
            {profile ? "Edit Profile →" : "Set up Profile →"}
          </Link>
        </div>
      </div>
    </div>
  );
}