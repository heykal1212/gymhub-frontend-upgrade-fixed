import './globals.css'; import { Nav } from '../components/Nav';
export const metadata = { title: 'GymHub', description: 'GymHub – Manage memberships, attendance, payments.' };
export default function RootLayout({ children }:{children:React.ReactNode}){
  return (<html lang="en"><body><div className="min-h-screen"><Nav/><main className="max-w-6xl mx-auto p-4 md:p-6">{children}</main></div></body></html>);
}