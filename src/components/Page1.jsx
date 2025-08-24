import React from 'react'
import { Mail, MapPin, Phone, ChevronRight } from 'lucide-react';

const Page1 = () => {
    return (

        <div>

            <div className="text-center text-black bg-[#48e4d4] p-1 text-lg font-medium">
                <p>Start your professional journey as an AQ Practitioner by enrolling now on our upcoming Certification  Programs! Enrol Today! </p>
            </div>

            <div className="min-h-screen bg-[radial-gradient(circle,#a7f3f0_0%,white_100%)]">

                <div className="flex flex-row gap-10 p-10">
                    <img src="./public/Images/Vector.png" className="h-10 " />

                    <div className="text-right bg-none">

                        <select name="Products" className="bg-transparent">
                            <option value="l">Products</option>
                            <option value="n">v0 by vercel</option>
                            <option value="l">loveable</option>
                        </select>

                        <select name="Solutions" className="bg-transparent">
                            <option value="1">Solution </option>
                            <option value="2">Solution 1 </option>
                            <option value="3">Solution 2</option>
                        </select>

                        <select name="Why us" className="bg-transparent">
                            <option value="w">Why Us</option>
                            <option value="p">Results</option>
                            <option value="l">Scalable</option>
                        </select>


                        <select name="Partners" className="bg-transparent">
                            <option value="w">Partners</option>
                            <option value="p">Results</option>
                            <option value="l">Scalable</option>
                        </select>

                        <select name="Resources" className="bg-transparent">
                            <option value="w">Resources</option>
                            <option value="p">Results</option>
                            <option value="l">Scalable</option>
                        </select>
                    </div>
                     
             <div className='flex gap-2'>
                       <button className="p-1 pl-3 pr-3 text-white transition-all duration-300 ease-in-out bg-yellow-500 rounded-3xl hover:bg-yellow-600 hover:scale-105">
                        Start Free Trial     </button>
               
                    <button className="p-1 pl-3 pr-3 text-yellow-500 transition-all duration-300 ease-in-out border-2 border-yellow-500 rounded-3xl sm:text-sm hover:bg-yellow-600 hover:scale-105 hover:text-white">
                        Request A Demo     </button>
             </div>
           <div className="flex justify-right">
                     <img src="./public/Images/Ellipse 3.png" className="h-10 " />
                    <p>Login</p>
                    <img src="./public/Images/Vector (4).png" className="h-10 p-2 border border-b border-yellow-500 rounded-3xl " />
                    <p>Support</p>
           </div>
</div>              

                <div className="text-center fixed-center md:flex-row ">
                    <h1 className='p-10 mt-20 text-5xl font-bold text-center'>Have a tour! Explore the <br /> Employment Hero <br /> platform.</h1>
                    <br />
                    <img src='./public/Images/div.img-card1.png' className='h-40 p-2 -mt-[160px] ml-[190px]' />

                    <p className="text-xl ">Get hands on with guided product demonstrations, watch <br /> our quick videos and understand the value Employment Hero <br />can bring to your organisation.</p>
                    {/* <img src="./public/Images/div.img-card1.png" className="h-40 ml-20" /> */}

                </div>
                <div className="flex justify-center gap-4 mt-4">
                    <button className="p-2 pl-3 pr-3 text-white transition-all duration-300 ease-in-out bg-yellow-500 rounded-3xl hover:bg-yellow-600 hover:scale-105">
                        Start Guide Product Tour     </button>


                    <button className="p-2 pl-10 pr-10 text-yellow-500 transition-all duration-300 ease-in-out border-2 border-yellow-500 rounded-3xl hover:bg-yellow-600 hover:scale-105 hover:text-white">
                        Explore     </button>
                </div>

                <img src="./public/Images/i.png" className="ml-[1000px] h-[140px] rounded-2xl mb-[200px] shadow-lg shadow-gray-300 " />

            </div>
            <img src='./public/Images/LogoAnimate.png' className="h-8 ml-[700px] -mt-[100px]" />

            <h1 className="text-xl font-bold ml-[100px] mb-[400px] ">Customer Rate - 4.5</h1>
            <div className="absolute inset-0 flex items-center justify-center ml-[700px] mt-[1100px] ">
                <div className="w-[500px] h-[500px] rounded-full border border-blue-400 opacity-40"></div>
                <div className="w-[600px] h-[600px] rounded-full border border-blue-400 opacity-40 absolute"></div>
                <div className="w-[700px] h-[700px] rounded-full border border-blue-400 opacity-40 absolute"></div>
            </div>
            <img src="./public/Images/download (1).png " className='h-[400px]  ml-[800px]  -mt-[400px]' />
            <div className="relative z-10 p-10 -mt-[300px] ml-[200px]">
                <h1 className="text-3xl font-bold">Create contracts <br />  in a matter of  seconds</h1>
                <br />
                <p className="text-gray-600">Draft contracts from automated templates and <br />  refine them with Juro’s AI Assistant.</p>
                <button className="px-6 py-2 mt-4 text-black transition-all duration-300 ease-in-out bg-yellow-500 rounded-3xl hover:bg-yellow-600 hover:scale-105 hover:text-white">Learn More</button>
            </div>

            <div className="w-40 h-10 bg-yellow-600 rounded-xl">
                <p className="p-2 text-white">discovery</p>
                <img src="./public/Images/Vector (1).png" /></div>
            <div className=""><h1 className="p-10 text-3xl font-bold text-center">Simple to set up, easy to stay organized</h1>
                <img src='./public/Images/image 7.png' className='ml-[400px] h-[500px] ' />

            </div>
            <div className="pl-[200px]  pr-[200px]">
                <h1 className="p-20 text-4xl font-bold text-left">Professional Leadership & Business <br />
                    Development Coaching</h1>
                <section>
                    <img src="./public/Images/image 8.png" className="h-[500px] p-10 -mt-[60px]" />
                </section>
                <section>

                    {/* <div className="text-right "> */}

                    <div className=" ml-[700px] w-300"  >

                        <h1 className="text-3xl font-bold -mt-[400px] word-spacing:[10px] " >1. Customized Training</h1>
                        <p>Empowering your team with the skills to take ownership, drive   <br />    performance, and achieve organizational excellence.</p>
                        <hr class="border-t-2 border-black my-4" />
                        <h1 className="text-3xl font-bold word-spacing:[40px] " >2. Professional & Agile coaching</h1>
                        <p>Professional & Agile coaching in accountability management, fostering a culture of ownership and continuous improvement.</p>
                        <hr class="border-t-2 border-black my-4" />
                        <h1 className="text-3xl font-bold " >3. Tech Solutions</h1>
                        <p>Leverage cutting-edge tech solutions in accountability management to ensure transparency, enhance tracking, and streamline compliance.</p>
                        <hr class="border-t-2 border-black my-4" />

                    </div>
                </section>
            </div>
            <br />
            <div>
                <h1 className="text-3xl font-bold -mt-[200px] word-spacing:[10px] text-left p-60" >Love to hear from you,<br />
                    Get in touch</h1>
                <br />
                <div className="flex items-center min-h-screen p-[60px] justify-left -mt-[350px] ml-[100px]">
                    <form className="w-full max-w-2xl p-6 space-y-4 bg-white shadow-md rounded-2xl">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 ">Name</label>
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    className="w-full p-2 mt-1 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone</label>
                                <input
                                    type="text"
                                    placeholder="Contact Number"
                                    className="w-full p-2 mt-1 bg-gray-100 border rounded-md border-gray-00 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">@Name</label>
                                <input
                                    type="text"
                                    placeholder="Company Name"
                                    className="w-full p-2 mt-1 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email</label>
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="w-full p-2 mt-1 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Query</label>
                            <textarea
                                rows="4"
                                placeholder="Tell us about your project"
                                className="w-full p-2 mt-1 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500" 
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 font-semibold text-black transition duration-300 bg-yellow-500 rounded-lg hover:bg-yellow-600"
                        >
                            Submit Query
                        </button>
                    </form>
                </div>
{/* 
                <div className="absolute inset-0 flex items-center justify-center mt-[3100px] mr-[600px]">
                    <div className="w-[500px] h-[500px] rounded-full border border-blue-200 opacity-40 absolute"></div>
                    <div className="w-[600px] h-[600px] rounded-full border border-blue-300 opacity-40 absolute"></div>
                    <div className="w-[700px] h-[700px] rounded-full border border-blue-400 opacity-40 absolute"></div>
                </div> */}
            </div>
            <div className=" justify-right p-30 -mt-[600px] ml-[900px]">
                <h2 className="mb-4 text-xl font-bold">Chat to us</h2>
                <p className="mb-2">Our friendly team is here to help.</p>
                <p className="mb-4 text-blue-500">hi@logohere.com</p>

                <h2 className="mb-4 text-xl font-bold">Visit us</h2>
                <p className="mb-2">Come say hello at our office HQ.</p>
                <p className="mb-4">100 Smith street Collingwood VIC 3066 AU</p>

                <h2 className="mb-4 text-xl font-bold">Call us</h2>
                <p className="mb-2">Mon-Fri from 8am to 5pm.</p>
                <p className="text-blue-500">+1 (555) 000-0000</p>
            </div>
            <footer className="py-12 mt-[300px] text-black bg-[#48e4d4]">
                <div className="container px-4 mx-auto">
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-4">
                        {/* Column 1: Logo & Copyright */}
                        <div className="flex flex-col items-center text-center md:items-start md:text-left">
                            <div className="flex items-center mb-4">
                                <img src="./public/Images/Vector black.png" alt="Accountability Management Logo" className="h-10" />
                                <h1 className="text-lg font-bold">Accountability  <br /></h1>
                                <h1 className="text-lg font-bold text-white"> Management</h1>

                            </div>
                            <p className="text-sm text-black">&copy; Copyrights 2024, All Rights Reserved.</p>
                        </div>

                        {/* Column 2: Products */}
                        <div className="flex flex-col items-center text-center md:items-start md:text-left">
                            <h4 className="mb-4 text-lg font-bold">Products</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="flex items-center hover:underline">Link 1 <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Link 2 <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Link 3 <ChevronRight size={16} className="ml-1" /></a></li>
                            </ul>
                        </div>

                        {/* Column 3: Services */}
                        <div className="flex flex-col items-center text-center md:items-start md:text-left">
                            <h4 className="mb-4 text-lg font-bold">Services</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="flex items-center hover:underline">Service 1 <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Service 2 <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Service 3 <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Service 4 <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Service 5 <ChevronRight size={16} className="ml-1" /></a></li>
                            </ul>
                        </div>

                        {/* Column 4: Company & Contact */}
                        <div className="flex flex-col items-center text-center md:items-start md:text-left">
                            <h4 className="mb-4 text-lg font-bold">Company</h4>
                            <ul className="mb-6 space-y-2">
                                <li><a href="#" className="flex items-center hover:underline">About Us <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Careers <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Assets <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Contact Us <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Privacy Policy <ChevronRight size={16} className="ml-1" /></a></li>
                                <li><a href="#" className="flex items-center hover:underline">Terms <ChevronRight size={16} className="ml-1" /></a></li>
                            </ul>
                        </div>
                        {/* <div className="flex flex-col items-center text-center md:items-start md:text-left">
                            <h4 className="mb-4 text-lg font-bold">Reach us at</h4>
                            <div className="space-y-2 text-sm text-black">
                                <div className="flex items-center">
                                    <Mail size={16} className="mr-2" />
                                    <a href="mailto:hi@bigathens.com" className="hover:underline">hi@bigathens.com</a>
                                </div>
                                <div className="flex items-center">
                                    <Phone size={16} className="mr-2" />
                                    <span>+1 (555) 000-0000</span>
                                </div>
                                <div className="flex items-start">
                                    <MapPin size={16} className="flex-shrink-0 mt-1 mr-2" />
                                    <span>100 Smith Street Collingwood VIC 3066 AU</span>
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Page1
