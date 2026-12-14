'use client';

import {
  Check,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  ShieldCheck,
  Trash2,
  User,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { z } from 'zod';

import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { useOrdersQuery } from '@/features/orders/hooks/use-orders-queries';
import { useOrdersStore } from '@/features/orders/store/use-orders-store';
import { useWishlistStore } from '@/features/wishlist/store/use-wishlist-store';
import { isSupabaseConfigured } from '@/shared/lib/supabase';

const authSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export function AccountView() {
  const { user, signIn, signUp, signOut, isLoading, error, clearError } = useAuthStore();
  const { data: orders } = useOrdersQuery();
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const { addresses, selectedAddressId, selectAddress, addAddress, removeAddress } =
    useOrdersStore();

  const [authMode, setAuthMode] = useState<'sign-in' | 'sign-up'>('sign-in');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldError, setFieldError] = useState<string | null>(null);

  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('Work');
  const [recipientName, setRecipientName] = useState('');
  const [line1, setLine1] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setFieldError(null);

    const parsed = authSchema.safeParse({ email, password });
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? 'Invalid credentials');
      return;
    }

    if (authMode === 'sign-up') {
      if (fullName.trim().length < 2) {
        setFieldError('Enter your full name');
        return;
      }
      await signUp(parsed.data.email, parsed.data.password, fullName);
    } else {
      await signIn(parsed.data.email, parsed.data.password);
    }
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !line1.trim() || !city.trim()) return;
    addAddress({
      label: addrLabel.trim() || 'Home',
      recipientName: recipientName.trim(),
      line1: line1.trim(),
      city: city.trim(),
      state: state.trim() || 'NY',
      postalCode: postalCode.trim() || '10001',
      country: 'United States',
    });
    setRecipientName('');
    setLine1('');
    setCity('');
    setState('');
    setPostalCode('');
    setShowAddrForm(false);
  };

  const displayError = fieldError ?? error;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-kste-text">Account</h1>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-kste-border-warm bg-white px-3 py-1.5 text-xs font-medium text-kste-secondary">
          <ShieldCheck size={15} className="text-kste-green" />
          {isSupabaseConfigured
            ? 'Connected to Supabase Backend'
            : 'Preview Mode'}
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Left: Profile / Auth */}
        <div className="space-y-5">
          {user ? (
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-kste-tile text-kste-navy">
                  <User size={26} />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-bold text-kste-text">{user.fullName}</h2>
                  <p className="text-sm text-kste-secondary">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FECACA] px-3.5 py-2 text-xs font-bold text-kste-sale hover:bg-red-50">
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleAuthSubmit}
              className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-kste-text">
                  {authMode === 'sign-in' ? 'Sign In to KSTE LLC' : 'Create KSTE Account'}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    clearError();
                    setFieldError(null);
                    setAuthMode((m) => (m === 'sign-in' ? 'sign-up' : 'sign-in'));
                  }}
                  className="text-xs font-bold text-kste-navy hover:underline">
                  {authMode === 'sign-in' ? 'Create Account' : 'Have an account? Sign In'}
                </button>
              </div>

              {authMode === 'sign-up' ? (
                <div>
                  <label className="block text-xs font-semibold text-kste-text">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1 h-11 w-full rounded-xl border border-kste-border bg-kste-bg px-3.5 text-sm outline-none focus:border-kste-navy"
                  />
                </div>
              ) : null}

              <div>
                <label className="block text-xs font-semibold text-kste-text">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@kstellc.com"
                  className="mt-1 h-11 w-full rounded-xl border border-kste-border bg-kste-bg px-3.5 text-sm outline-none focus:border-kste-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-kste-text">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="mt-1 h-11 w-full rounded-xl border border-kste-border bg-kste-bg px-3.5 text-sm outline-none focus:border-kste-navy"
                />
              </div>

              {displayError ? (
                <p className="text-xs font-semibold text-kste-sale">{displayError}</p>
              ) : null}

              <button
                type="submit"
                disabled={isLoading}
                className="flex h-11 w-full items-center justify-center rounded-xl bg-kste-navy text-sm font-bold text-white hover:bg-kste-navy-pressed disabled:opacity-70">
                {isLoading
                  ? 'Please wait...'
                  : authMode === 'sign-in'
                    ? 'Sign In'
                    : 'Create Account'}
              </button>
            </form>
          )}

          {/* Quick Stats Links */}
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/orders"
              className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm hover:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-kste-subtle text-kste-navy">
                <Package size={19} />
              </div>
              <div>
                <p className="text-sm font-bold text-kste-text">My Orders</p>
                <p className="text-xs text-kste-secondary">{orders.length} total</p>
              </div>
            </Link>

            <Link
              href="/wishlist"
              className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm hover:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-kste-subtle text-kste-sale">
                <Heart size={19} />
              </div>
              <div>
                <p className="text-sm font-bold text-kste-text">Saved Wishlist</p>
                <p className="text-xs text-kste-secondary">{wishlistCount} items</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Right: Addresses */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-kste-text">Shipping Addresses</h2>
            <button
              type="button"
              onClick={() => setShowAddrForm((v) => !v)}
              className="inline-flex items-center gap-1 rounded-xl bg-kste-navy px-3 py-1.5 text-xs font-bold text-white hover:bg-kste-navy-pressed">
              <Plus size={14} />
              <span>Add Address</span>
            </button>
          </div>

          {showAddrForm ? (
            <form
              onSubmit={handleSaveAddress}
              className="space-y-2.5 rounded-2xl bg-white p-4 shadow-sm">
              <input
                type="text"
                placeholder="Label (Home, Work)"
                value={addrLabel}
                onChange={(e) => setAddrLabel(e.target.value)}
                className="h-10 w-full rounded-xl border border-kste-border bg-kste-bg px-3 text-sm outline-none"
              />
              <input
                type="text"
                placeholder="Recipient Full Name"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="h-10 w-full rounded-xl border border-kste-border bg-kste-bg px-3 text-sm outline-none"
              />
              <input
                type="text"
                placeholder="Street Address"
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                className="h-10 w-full rounded-xl border border-kste-border bg-kste-bg px-3 text-sm outline-none"
              />
              <div className="grid grid-cols-4 gap-2">
                <input
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="col-span-2 h-10 rounded-xl border border-kste-border bg-kste-bg px-3 text-sm outline-none"
                />
                <input
                  type="text"
                  placeholder="State"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="h-10 rounded-xl border border-kste-border bg-kste-bg px-3 text-sm outline-none"
                />
                <input
                  type="text"
                  placeholder="ZIP"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="h-10 rounded-xl border border-kste-border bg-kste-bg px-3 text-sm outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-10 w-full rounded-xl bg-kste-navy text-sm font-bold text-white">
                Save Address
              </button>
            </form>
          ) : null}

          <div className="space-y-3">
            {addresses.map((address) => {
              const isSelected = address.id === selectedAddressId;
              return (
                <div
                  key={address.id}
                  onClick={() => selectAddress(address.id!)}
                  className={`cursor-pointer rounded-2xl border-[1.5px] p-4 shadow-sm transition-colors ${
                    isSelected
                      ? 'border-kste-blue bg-kste-blue-tint'
                      : 'border-transparent bg-white'
                  }`}>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-kste-text">
                      <MapPin size={15} className="text-kste-navy" />
                      {address.label}
                    </span>
                    <div className="flex items-center gap-2">
                      {isSelected ? (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-kste-blue text-white">
                          <Check size={12} />
                        </span>
                      ) : null}
                      {addresses.length > 1 ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeAddress(address.id!);
                          }}
                          aria-label="Remove address"
                          className="text-kste-muted-text hover:text-kste-sale">
                          <Trash2 size={15} />
                        </button>
                      ) : null}
                    </div>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-kste-text">
                    {address.recipientName}
                  </p>
                  <p className="text-xs text-kste-secondary">{address.line1}</p>
                  <p className="text-xs text-kste-secondary">
                    {address.city}, {address.state} {address.postalCode}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
