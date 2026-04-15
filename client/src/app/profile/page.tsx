'use client';

import { useSelector } from 'react-redux';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { RootState } from '@/store/store';

export default function ProfilePage() {
  const { user } = useSelector((state: RootState) => state.auth);

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold">User not logged in</h1>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Your Profile</h1>

      <div className="space-y-4">
        <ProfileDetail label="Name" value={user.name} />
        <ProfileDetail label="Email" value={user.email} />
        <ProfileDetail label="Phone" value={user.phone} />
        <ProfileDetail label="Address" value={user.address} />
        <ProfileDetail label="City" value={user.city} />
        <ProfileDetail label="State" value={user.state} />
        <ProfileDetail label="ZIP Code" value={user.zip} />
        <ProfileDetail label="Country" value={user.country} />
      </div>

      <div className="mt-6">
        <Button onClick={() => toast.info('Edit functionality coming soon')}>
          Edit Profile
        </Button>
      </div>
    </div>
  );
}

function ProfileDetail({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-base font-medium">{value || '—'}</p>
    </div>
  );
}
