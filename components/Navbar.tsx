import Link from 'next/link';

const links = [
  { href: '/search', label: 'Find A Donor' },
  { href: '/register', label: 'Become A Donor' },
  { href: '/manage', label: 'Manage My Entry' },
];

export default function Navbar() {
  return (
    <header className='border-b bg-white'>
      <nav className='mx-auto flex max-w-4xl items-center justify-between p-4'>
        <Link href='/' className='text-xl font-bold text-red-600'>DonorLink</Link>
        <div className='flex gap-4 text-sm'>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className='hover:text-red-600'>{l.label}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}