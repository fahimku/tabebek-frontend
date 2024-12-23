import React, { useRef, useState } from 'react'
import Slider from 'react-slick'
import { Link as RouterLink } from 'react-router-dom';
import {motion} from 'framer-motion';
// material
import { CardContent, Box, Card, Typography, styled, alpha, useTheme } from '@mui/material';
import mockData from 'src/utils/mock-data';
import { MotionContainer, varFadeInRight } from 'src/components/animate';
import CarouselControlsPaging1 from './CarouselControlsPaging1';
import CarouselControlsArrowsBasic1 from './CarouselControlsArrowsBasic1';


const TITLES = ['Harry Potter and the Deathly Hallows - Part 2', 'Disney Zombies 2', 'Lightroom mobile - Koloro'];

const MOCK_APPS = [...Array(3)].map((_, index) => ({
    id: mockData.id(index),
    title: TITLES[index],
    description: mockData.text.title(index),
    image: mockData.image.feed(index)
}));

const CarouselImgStyle = styled('img')(({ theme }) => ({
    height: 280,
    width: '100%',
    objectFit: 'cover',
    [theme.breakpoints.up('xl')]: {
        height: 320
    }
}));

function CarouselItem({ item, isActive }) {
    const { image, title, description } = item;

    return (
        <RouterLink to="#">
            <Box sx={{ position: 'relative' }}>
                <Box
                    sx={{
                        top: 0,
                        width: 1,
                        height: 1,
                        position: 'absolute',
                        bgcolor: (theme) => alpha(theme.palette.grey[900], 0.72)
                    }}
                />
                <CarouselImgStyle alt={title} src={image} />
                <CardContent
                    sx={{
                        bottom: 0,
                        width: 1,
                        textAlign: 'left',
                        position: 'absolute',
                        color: 'common.white'
                    }}
                >
                    <MotionContainer open={isActive}>
                        <motion.div variants={varFadeInRight}>
                            <Typography
                                variant="overline"
                                sx={{
                                    mb: 1,
                                    opacity: 0.48,
                                    display: 'block'
                                }}
                            >
                                Featured App
                            </Typography>
                        </motion.div>
                        <motion.div variants={varFadeInRight}>
                            <Typography variant="h5" gutterBottom noWrap>
                                {title}
                            </Typography>
                        </motion.div>
                        <motion.div variants={varFadeInRight}>
                            <Typography variant="body2" noWrap>
                                {description}
                            </Typography>
                        </motion.div>
                    </MotionContainer>
                </CardContent>
            </Box>
        </RouterLink>
    );
}



const AppFeatured = () => {
    const theme = useTheme();
    const carouselRef = useRef();
    const [currentIndex, setCurrentIndex] = useState(theme.direction === 'rtl' ? MOCK_APPS.length - 1 : 0);

    const settings = {
        speed: 800,
        dots: true,
        arrows: false,
        autoplay: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        rtl: Boolean(theme.direction === 'rtl'),
        beforeChange: (current, next) => setCurrentIndex(next),
        ...CarouselControlsPaging1({
            color: 'primary.main',
            sx: {
                top: theme.spacing(3),
                left: theme.spacing(3),
                bottom: 'auto',
                right: 'auto'
            }
        })
    };

    const handlePrevious = () => {
        carouselRef.current.slickPrev();
    };

    const handleNext = () => {
        carouselRef.current.slickNext();
    };

  return (
      <Card>
          <Slider ref={carouselRef} {...settings}>
              {MOCK_APPS.map((app, index) => (
                  <CarouselItem key={app.id} item={app} isActive={index === currentIndex} />
              ))}
          </Slider>

          <CarouselControlsArrowsBasic1 arrowLine={true} onNext={handleNext} onPrevious={handlePrevious} />
      </Card>
  )
}

export default AppFeatured