import Image from 'next/image';
import azul from '../../public/azul.svg';

export default function Home() {
  return (
    <>
      <section className="h-screen w-full flex justify-center items-center">
        <Image 
          src={azul} 
          alt='back' 
          fill 
          className="object-cover opacity-20" 
          priority
        />
        <h1 className = "text-5xl">UN SALUDO DE AZUL ADHARITA</h1>
      </section>
    </>
  );
}