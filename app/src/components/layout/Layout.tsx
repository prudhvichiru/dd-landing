import { type ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface Props {
  children: ReactNode;
  currentGroup: string;
  currentKey: string;
}

export function Layout({ children, currentGroup }: Props) {
  return (
    <>
      <Header currentGroup={currentGroup} />
      <main id="main" className="pt-[72px]">
        {children}
      </main>
      <Footer />
    </>
  );
}
