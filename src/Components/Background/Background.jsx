import './Background.css'
import video1 from '../../assets/video1.mp4'
import image1 from '../../assets/image1.jpg'
import image2 from '../../assets/image2.jpeg'
import image3 from '../../assets/image3.jpeg'
import { useEffect, useRef, useState } from 'react'

const getBgData = (playStatus, heroCount) => {
    if (playStatus) {
        return { type: 'video', src: video1, key: 'video' }
    } else if (heroCount === 0) {
        return { type: 'img', src: image1, key: 'img1', alt: 'background1' }
    } else if (heroCount === 1) {
        return { type: 'img', src: image2, key: 'img2', alt: 'background2' }
    } else if (heroCount === 2) {
        return { type: 'img', src: image3, key: 'img3', alt: 'background3' }
    }
    return null
}

const Background = ({ playStatus, heroCount }) => {
    const [prevBg, setPrevBg] = useState(getBgData(playStatus, heroCount))
    const [currBg, setCurrBg] = useState(getBgData(playStatus, heroCount))
    const [fadeIn, setFadeIn] = useState(false)

    useEffect(() => {
        const newBg = getBgData(playStatus, heroCount)
        if (newBg.key !== currBg.key) {
            setPrevBg(currBg)
            setCurrBg(newBg)
            setFadeIn(true)
            const timeout = setTimeout(() => {
                setPrevBg(newBg)
                setFadeIn(false)
            }, 800) // match with CSS transition duration
            return () => clearTimeout(timeout)
        }
    }, [playStatus, heroCount])

    return (
        <div className="background-stack">
            {prevBg && (
                prevBg.type === 'video' ? (
                    <video
                        key={prevBg.key}
                        className="background"
                        autoPlay
                        loop
                        muted
                    >
                        <source src={prevBg.src} type="video/mp4" />
                    </video>
                ) : (
                    <img
                        key={prevBg.key}
                        src={prevBg.src}
                        className="background"
                        alt={prevBg.alt}
                    />
                )
            )}
            {currBg && (
                currBg.type === 'video' ? (
                    <video
                        key={currBg.key}
                        className={`background fade-bg ${fadeIn ? 'fade-in' : ''}`}
                        autoPlay
                        loop
                        muted
                    >
                        <source src={currBg.src} type="video/mp4" />
                    </video>
                ) : (
                    <img
                        key={currBg.key}
                        src={currBg.src}
                        className={`background fade-bg ${fadeIn ? 'fade-in' : ''}`}
                        alt={currBg.alt}
                    />
                )
            )}
        </div>
    )
}

export default Background