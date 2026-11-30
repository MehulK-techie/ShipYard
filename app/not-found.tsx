import Link from 'next/link';
export default function NotFound() {
  return (<main className='container'><div className='notfound'><h1>Product not found</h1><p>We could not find that item.</p><Link href='/' className='back-link'>← Back to catalog</Link></div></main>);
}
