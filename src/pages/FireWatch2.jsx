import React, { useEffect, useState } from 'react'
import { Parallax, ParallaxLayer } from '@react-spring/parallax'
import Lenis from '@studio-freight/lenis'
// import mountain from './../assets/firewatch/background.png'
// import jungle1 from './../assets/firewatch/jungle1.png'
// import mountains from './../assets/firewatch/mountains.png'
// import jungle2 from './../assets/firewatch/jungle2.png'
// import jungle3 from './../assets/firewatch/jungle3.png'
// import jungle4 from './../assets/firewatch/jungle4.png'
// import jungle5 from './../assets/firewatch/jungle5.png'
// import logo_land from './../assets/firewatch/logo_land.png'
// import man_on_mountain from './../assets/firewatch/man_on_mountain.png'

const FireWatch2 = () => {
    const [isLoading, setIsLoading] = useState(true);

    const mountain = 'https://ik.imagekit.io/zao27ljlg/FireWatch/background.png?updatedAt=1756823218505';
    const mountains = 'https://ik.imagekit.io/zao27ljlg/FireWatch/mountains.png?updatedAt=1756823218154';
    const logo_land = 'https://ik.imagekit.io/zao27ljlg/FireWatch/logo_land.png?updatedAt=1756823216852';
    const jungle1 = 'https://ik.imagekit.io/zao27ljlg/FireWatch/jungle1.png?updatedAt=1756823218674'
    const jungle2 = 'https://ik.imagekit.io/zao27ljlg/FireWatch/jungle2.png?updatedAt=1756823217181'
    const jungle3 = 'https://ik.imagekit.io/zao27ljlg/FireWatch/jungle3.png?updatedAt=1756823218463'
    const jungle4 = 'https://ik.imagekit.io/zao27ljlg/FireWatch/jungle4.png?updatedAt=1756823217199'
    const man_on_mountain = 'https://ik.imagekit.io/zao27ljlg/FireWatch/man_on_mountain.png?updatedAt=1756823218174'
    const jungle5 = 'https://ik.imagekit.io/zao27ljlg/FireWatch/jungle5.png?updatedAt=1756823216591'

    useEffect(() => {
        const images = [mountain, mountains, logo_land, jungle1, jungle2, jungle3, jungle4, man_on_mountain, jungle5];

        let loadedImages = 0;

        const loadImage = (src) => {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => {
                    loadedImages++;
                    resolve();
                };
                img.onerror = reject;
                img.src = src;
            });
        };

        const loadAllImages = async () => {
            try {
                await Promise.all(images.map(loadImage));
                setIsLoading(false);
            } catch (error) {
                console.error('Error loading images:', error);
                setIsLoading(false);
            }
        };

        loadAllImages();
    }, []);



    if (isLoading) {
        return (
            <div className='w-full h-screen bg-black flex items-center justify-center'>
                <div className='text-center'>
                    <div className='w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
                    <div className='text-white text-xl'>Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className='w-full h-screen'>
            <Parallax pages={2} className='w-full h-full' config={{ friction: 0, tension: 0 }}>
                <ParallaxLayer speed={-0.8} offset={0} className='flex items-center justify-center' style={{ backgroundImage: `url(${mountain})`, backgroundPosition: 'bottom center', backgroundSize: 'cover' }}>
                </ParallaxLayer>
                <ParallaxLayer speed={-0.7} offset={0} className='flex items-center justify-center' style={{ backgroundImage: `url(${mountains})`, backgroundPosition: 'bottom center', backgroundSize: 'cover' }}>
                </ParallaxLayer>
                <ParallaxLayer speed={-0.6} offset={0} className='flex items-center justify-center' style={{ backgroundImage: `url(${logo_land})`, backgroundPosition: 'bottom center', backgroundSize: 'cover' }}>
                </ParallaxLayer>
                <ParallaxLayer speed={-0.5} offset={0} className='flex items-center justify-center' style={{ backgroundImage: `url(${jungle1})`, backgroundPosition: 'bottom center', backgroundSize: 'cover' }}>
                </ParallaxLayer>
                <ParallaxLayer speed={-0.4} offset={0} className='flex items-center justify-center' style={{ backgroundImage: `url(${jungle2})`, backgroundPosition: 'bottom center', backgroundSize: 'cover' }}>
                </ParallaxLayer>
                <ParallaxLayer speed={-0.3} offset={0} className='flex items-center justify-center' style={{ backgroundImage: `url(${jungle3})`, backgroundPosition: 'bottom center', backgroundSize: 'cover' }}>
                </ParallaxLayer>
                <ParallaxLayer speed={-0.2} offset={0} className='flex items-center justify-center' style={{ backgroundImage: `url(${jungle4})`, backgroundPosition: 'bottom center', backgroundSize: 'cover' }}>
                </ParallaxLayer>
                <ParallaxLayer speed={-0.1} offset={0} className='flex items-center justify-center' style={{ backgroundImage: `url(${man_on_mountain})`, backgroundPosition: 'bottom center', backgroundSize: 'cover' }}>
                </ParallaxLayer>
                <ParallaxLayer speed={0} offset={0} className='flex items-center justify-center' style={{ backgroundImage: `url(${jungle5})`, backgroundPosition: 'bottom center', backgroundSize: 'cover' }}>
                </ParallaxLayer>

                <ParallaxLayer speed={0} offset={1.0} className='flex flex-col items-center bg-[#210002] pt-15 h-fit'>
                    <h1 className='text-yellow-500 font-bold text-5xl'>Firewatch</h1>

                    <div className='flex flex-col md:flex-row gap-10 px-15 mt-20'>
                        <div>
                            <p className='text-yellow-500 text-xl mb-10'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa tempora nulla, nisi fugit deserunt odio sunt excepturi nam rem earum qui eaque neque pariatur tenetur aspernatur ducimus aut veritatis quasi.
                            </p>
                            <p className='text-yellow-500 text-xl mb-10'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa tempora nulla, nisi fugit deserunt odio sunt excepturi nam rem earum qui eaque neque pariatur tenetur aspernatur ducimus aut veritatis quasi.
                            </p>
                            <p className='text-yellow-500 text-xl mb-10'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa tempora nulla, nisi fugit deserunt odio sunt excepturi nam rem earum qui eaque neque pariatur tenetur aspernatur ducimus aut veritatis quasi.
                            </p>
                            <p className='text-yellow-500 text-xl mb-10'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa tempora nulla, nisi fugit deserunt odio sunt excepturi nam rem earum qui eaque neque pariatur tenetur aspernatur ducimus aut veritatis quasi.
                            </p>
                        </div>

                        <div>
                            <p className='text-yellow-500 text-xl mb-10'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa tempora nulla, nisi fugit deserunt odio sunt excepturi nam rem earum qui eaque neque pariatur tenetur aspernatur ducimus aut veritatis quasi.
                            </p>
                            <p className='text-yellow-500 text-xl mb-10'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa tempora nulla, nisi fugit deserunt odio sunt excepturi nam rem earum qui eaque neque pariatur tenetur aspernatur ducimus aut veritatis quasi.
                            </p>
                            <p className='text-yellow-500 text-xl mb-10'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa tempora nulla, nisi fugit deserunt odio sunt excepturi nam rem earum qui eaque neque pariatur tenetur aspernatur ducimus aut veritatis quasi.
                            </p>
                            <p className='text-yellow-500 text-xl mb-10'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa tempora nulla, nisi fugit deserunt odio sunt excepturi nam rem earum qui eaque neque pariatur tenetur aspernatur ducimus aut veritatis quasi.
                            </p>

                        </div>

                    </div>
                </ParallaxLayer>

            </Parallax>

            {/* <Parallax pages={2} className='w-full h-full'>
              <ParallaxLayer offset={0}
                className='parallax-item w-full h-full'
                style={{backgroundImage: `url(${mountain})`}}
              >            
            </ParallaxLayer>
    
            <ParallaxLayer offset={0} >
                <div></div>                
            </ParallaxLayer>
            <ParallaxLayer offset={0} >
                <div></div>                
            </ParallaxLayer>
            <ParallaxLayer offset={0} >
                <div></div>                
            </ParallaxLayer>
            <ParallaxLayer offset={0} >
                <div></div>                
            </ParallaxLayer>
            <ParallaxLayer offset={0} >
                <div></div>                
            </ParallaxLayer>
            <ParallaxLayer offset={0} >
                <div></div>                
            </ParallaxLayer>
            <ParallaxLayer offset={0} >
                <div></div>                
            </ParallaxLayer>
            <ParallaxLayer offset={0} >
                <div></div>                
            </ParallaxLayer>
            <ParallaxLayer offset={0} >
                <div></div>                
            </ParallaxLayer>

        </Parallax> */}
        </div>
    )
}

export default FireWatch2