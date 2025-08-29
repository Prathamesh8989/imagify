import React from 'react';
import { assets, testimonialsData } from '../assets/assets';
import { motion } from 'framer-motion'

const Testimonials = () => {
  return (
    <section className="my-20 px-6">
      <motion.div 
      initial={{ opacity: 0.2 , y:100}}
      transition={{duration: 1}}
      whileInView={{opacity:1, y:0}}
      viewport={{ once: true}}  
      className="max-w-6xl mx-auto flex flex-col items-center text-center">
        <h1 className="text-3xl sm:text-4xl font-semibold mb-2">
          Customer Testimonials
        </h1>
        <p className="text-gray-500 mb-12">What Our Users Are Saying</p>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/20 p-8 rounded-2xl shadow-md border flex flex-col items-center hover:scale-[1.02] transition-all"
            >
              <img
                src={testimonial.image}
                alt={`${testimonial.name}'s profile`}
                className="rounded-full w-16 h-16 object-cover mb-4"
              />
              <h2 className="text-lg font-semibold">{testimonial.name}</h2>
              <p className="text-gray-500 text-sm mb-3">{testimonial.role}</p>

              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <img
                    key={i}
                    src={assets.rating_star}
                    alt="rating star"
                    className="w-4 h-4"
                  />
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed text-center">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
