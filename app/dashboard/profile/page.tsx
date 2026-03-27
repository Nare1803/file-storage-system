import { getProfile } from "@/actions/profile";
import { ProfileForm } from "@/app/components/ProfileForm";

export default async function ProfilePage() {
  const profile = await getProfile();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Doctor Profile</h1>
        <p className="text-gray-500 mt-1">
          Update your professional information and upload your medical diploma.
        </p>
      </div>
      <ProfileForm initialData={profile} />
    </div>
  );
}
