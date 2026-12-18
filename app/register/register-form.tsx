'use client';

import { useActionState } from 'react';
import { registerDonor, type RegisterState } from './actions';
import { BLOOD_GROUPS } from '@/lib/blood';

const field = 'w-full rounded border p-2';

export default function RegisterForm() {
  const [state, action, pending] = useActionState<RegisterState, FormData>(
    registerDonor,
    {}
  );

  if (state.token) {
    return (
      <div className='rounded border border-green-300 bg-green-50 p-6'>
        <h2 className='text-xl font-bold'>You are registered</h2>
        <p className='mt-2'>Save this manage code now. It is shown only once.</p>
        <p className='mt-3 rounded bg-white p-3 font-mono text-lg'>{state.token}</p>
      </div>
    );
  }

  const err = (name: string) => state.errors?.[name]?.[0];

  return (
    <form action={action} className='space-y-4'>
      <input type='text' name='website' className='hidden' tabIndex={-1} autoComplete='off' />

      <div>
        <label htmlFor='name' className='block text-sm font-medium'>Full name</label>
        <input id='name' name='name' className={field} />
        <p className='text-sm text-red-600'>{err('name')}</p>
      </div>

      <div>
        <label htmlFor='bloodGroup' className='block text-sm font-medium'>Blood group</label>
        <select id='bloodGroup' name='bloodGroup' className={field} defaultValue=''>
          <option value='' disabled>Select</option>
          {BLOOD_GROUPS.map((g) => (
            <option key={g.value} value={g.value}>{g.label}</option>
          ))}
        </select>
        <p className='text-sm text-red-600'>{err('bloodGroup')}</p>
      </div>

      <div>
        <label htmlFor='city' className='block text-sm font-medium'>City</label>
        <input id='city' name='city' className={field} />
        <p className='text-sm text-red-600'>{err('city')}</p>
      </div>

      <div>
        <label htmlFor='phone' className='block text-sm font-medium'>Phone with country code</label>
        <input id='phone' name='phone' placeholder='923001234567' className={field} />
        <p className='text-sm text-red-600'>{err('phone')}</p>
      </div>

      <div>
        <label htmlFor='lastDonation' className='block text-sm font-medium'>
          Last donation date (optional)
        </label>
        <input id='lastDonation' name='lastDonation' type='date' className={field} />
        <p className='text-sm text-red-600'>{err('lastDonation')}</p>
      </div>

      <label className='flex gap-2 text-sm'>
        <input type='checkbox' name='consent' />
        I agree that my name, blood group, city and phone number can be shown to people
        searching for a donor.
      </label>
      <p className='text-sm text-red-600'>{err('consent')}</p>

      <p className='text-sm text-red-600'>{state.message}</p>

      <button
        disabled={pending}
        className='rounded bg-red-600 px-5 py-2 text-white disabled:opacity-50'
      >
        {pending ? 'Saving...' : 'Register as donor'}
      </button>
    </form>
  );
}