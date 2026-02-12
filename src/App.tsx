import Logo from './components/Logo';
import Google from './components/Google';
import Apple from './components/Apple';
import Spotify from './components/Spotify';
import Pocket from './components/Pocket';
import { useState } from 'react';
import { isEmail } from 'validator';

function App() {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleClick = () => {
    if (!isEmail(input)) {
      setError('Oops! Please check your email address');
      return;
    }
    setError('');
  };
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);

    setError('');
  };

  return (
    <main className='relative h-screen  py-10 px-10 flex flex-col items-center gap-5 justify-center md:items-start lg:px-80'>
      {/* Imagen de fondo con clip-path */}
      <div className='absolute inset-0 bg-[linear-gradient(#121725d5,#121725d5),url("./assets/mobile/image-host.jpg")] bg-no-repeat bg-cover md:bg-[url("./assets/tablet/image-host.jpg")] md:bg-auto md:bg-right-top md:clip lg:bg-[url("./assets/desktop/image-host.jpg")] lg:bg-auto lg:bg-[position:right_center]' />

      <div className='relative z-10'>
        <Logo className='w-[135px]  md:w-[100px] md:h-auto' />
      </div>

      <article className='relative z-10 text-center space-y-5 mt-10 md:text-start md:max-w-100 lg:max-w-[600px]'>
        <h1 className='text-green leading-[1.2] text-3xl uppercase md:text-5xl'>
          {' '}
          Publish your podcasts <span className='text-white'>everywhere</span>.
        </h1>
        <p className='leading-[1.2] text-sm text-blue-300 md:text-lg'>
          Upload your audio to Pod with a single click. We’ll then distribute your podcast to
          Spotify, Apple Podcasts, Google Podcasts, Pocket Casts and more!
        </p>
      </article>

      <div className='relative z-10 w-ful flex  flex-col gap-15 md:flex-col-reverse'>
        <div className='flex items-center gap-2 mt-5 md:gap-10'>
          <Spotify width={60} className='md:w-[96px] md:h-auto' />
          <Apple width={60} className='md:w-[78px] md:h-auto' />
          <Google width={90} className='md:w-[128px] md:h-auto' />
          <Pocket width={80} className='md:w-[129px] md:h-auto' />
        </div>

        <div className='flex flex-col gap-2 md:hidden'>
          <input
            placeholder='Email address'
            className={`py-3 px-4 bg-gray-600 rounded-full text-white outline-none ${error ? 'border-2 border-red' : ''}`}
            type='email'
            value={input}
            onChange={(e) => handleInput(e)}
          />
          <button
            onClick={handleClick}
            className='bg-green text-sm font-bold text-gray-950 px-4 py-3 rounded-full'>
            Request Access
          </button>
          {error && <p className='text-red font-medium text-center text-sm mt-1'>{error}</p>}
        </div>

        {/* Version tablet y desktop */}
        <div
          className={`hidden md:flex md:items-center md:gap-4 relative pl-4 bg-gray-600 rounded-full text-white md:max-w-md  ${error ? 'outline-2 outline-red' : ''}`}>
          <input
            value={input}
            onChange={(e) => handleInput(e)}
            className='outline-none'
            placeholder='Email address'
            type='email'
          />
          <button
            onClick={handleClick}
            className='bg-green text-sm font-bold text-gray-950 px-4 py-3 rounded-full ml-auto cursor-pointer hover:bg-green-100 transition-colors duration-300'>
            Request Access
          </button>
          {error && (
            <p className='text-red absolute top-15 font-medium text-center text-sm mt-1'>{error}</p>
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
