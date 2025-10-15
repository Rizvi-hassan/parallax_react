import { Parallax, ParallaxLayer } from '@react-spring/parallax'
import cat from './../assets/cat.gif'
import land from './../assets/land.png'
import moon from './../assets/moon.png'
import { useRef } from 'react'

function MoonLand() {

    const ref = useRef();

    return (
        <div>
            <Parallax pages={4} ref={ref}
                style={{
                    width: '100%',

                }}
            >
                <ParallaxLayer
                    sticky={{ start: 0, end: 4 }}
                >
                    
                </ParallaxLayer>
                
                <ParallaxLayer
                    offset={0}
                    speed={1}
                    factor={2}
                    style={{
                        backgroundImage: `url(${moon})`,
                        backgroundSize: 'contain',
                        

                    }}
                />

                <ParallaxLayer
                    offset={2}
                    speed={1}
                    factor={3}
                    style={{
                        backgroundImage: `url(${land})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'top center',
                        maxHeight: '100%',
                    }}
                >
                </ParallaxLayer>

                <ParallaxLayer
                    sticky={{ start: 1.0, end: 2 }}
                    style={{ textAlign: 'center',
                        backgroundImage: `url(${cat})`,
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '500px',
                        backgroundPosition: 'center',

                     }}
                >
                    
                </ParallaxLayer>

                <ParallaxLayer offset={0.2} speed={0.05}
                    onClick={() => ref.current.scrollTo(3)}
                >
                    <h2>Welcome to my website</h2>
                </ParallaxLayer>

                <ParallaxLayer offset={3.1} speed={2}
                    onClick={() => ref.current.scrollTo(0)} >
                    <h2>Web development is fun</h2>
                </ParallaxLayer>


            </Parallax>

        </div>
    )
}

export default MoonLand
