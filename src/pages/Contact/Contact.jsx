import React, { useRef } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import emailjs from 'emailjs-com'

const Contact = () => {
  const form = useRef()

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs
      .sendForm(
        'service_yo2t4qb', // Step 2 থেকে কপি করা Service ID
        'template_9bj8eon', // Step 3 থেকে কপি করা Template ID
        '#contant-form',
        {
          publicKey: 'P741Y4V4ojQNoyflK',
        }
        // Step 4 থেকে কপি করা Public Key
      )
      .then(
        (result) => {
          console.log(result.text)
          alert('✅ Message sent successfully!')
          form.current.reset()
        },
        (error) => {
          console.log(error.text)
          alert('❌ Failed to send message!')
        }
      )
  }

  return (
    <section className='bg-gray-50 py-16'>
      <div className='container mx-auto px-4'>
        {/* Heading */}
        <div className='text-center mb-12'>
          <h2 className='text-3xl sm:text-4xl font-bold text-gray-900'>
            Contact Us
          </h2>
          <p className='mt-3 text-gray-600 max-w-lg mx-auto'>
            Have questions or need help? Get in touch with us and we'll respond
            as soon as possible.
          </p>
        </div>

        {/* Content */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
          {/* Contact Info */}
          <div className='bg-white p-8 rounded-xl shadow-lg'>
            <h3 className='text-xl font-semibold mb-6 text-gray-800'>
              Our Information
            </h3>
            <ul className='space-y-6'>
              <li className='flex items-center gap-4'>
                <MapPin className='w-6 h-6 text-green-600' />
                <span className='text-gray-700'>
                  123 Green Street, Food City, USA
                </span>
              </li>
              <li className='flex items-center gap-4'>
                <Phone className='w-6 h-6 text-green-600' />
                <span className='text-gray-700'>+1 (555) 123-4567</span>
              </li>
              <li className='flex items-center gap-4'>
                <Mail className='w-6 h-6 text-green-600' />
                <span className='text-gray-700'>support@foodtracker.com</span>
              </li>
            </ul>

            {/* Google Map */}
            <div className='mt-8'>
              <iframe
                title='Google Map'
                src='https://www.google.com/maps/embed?pb=!1m18!...'
                width='100%'
                height='250'
                style={{ border: 0 }}
                allowFullScreen=''
                loading='lazy'
                className='rounded-xl'
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className='bg-white p-8 rounded-xl shadow-lg text-black'>
            <h3 className='text-xl font-semibold mb-6 text-gray-800'>
              Send Us a Message
            </h3>
            <form id='contant-form' className='space-y-6' onSubmit={sendEmail}>
              <div>
                <label className='block text-gray-700 mb-2'>Name</label>
                <input
                  type='text'
                  placeholder='Your Name'
                  className='w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none'
                />
              </div>
              <div>
                <label className='block text-gray-700 mb-2'>Email</label>
                <input
                  type='email'
                  placeholder='Your Email'
                  className='w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none'
                />
              </div>
              <div>
                <label className='block text-gray-700 mb-2'>Message</label>
                <textarea
                  rows='4'
                  placeholder='Your Message'
                  className='w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none'
                ></textarea>
              </div>
              <button
                type='submit'
                className='w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300'
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
