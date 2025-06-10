




// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Home = () => {
//   const [profile, setProfile] = useState({});

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/user`);
//         console.log("Fetched profile:", res.data); 
//         setProfile(res.data);
//       } catch (error) {
//         console.error("Error fetching profile:", error);
//       }
//     };

//     fetchProfile();
//   }, []);

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-10">
//       {/* Header Section */}
//       <header className="bg-white p-6 rounded-lg shadow flex flex-col md:flex-row gap-6 items-center">

//         <img
//            src={profile.profilePicture || "https://wallpapers-clan.com/wp-content/uploads/2024/06/cute-cat-peeking-over-edge-desktop-wallpaper-preview.jpg"}
//           alt={profile.name}
//           className="w-1/4 h-1/4 rounded-xl border-4 border-blue-500 shadow"
//         />
//         <div>
//           <h1 className="text-3xl font-bold text-gray-800">
//             {profile.name?.split(" ")[0]}{" "}
//             <span className="text-blue-600">{profile.name?.split(" ")[1]}</span>
//           </h1>
//           <p className="text-lg text-gray-600 mb-4">{profile.position}</p>
//           <p className="text-sm">
//             <strong>Email:</strong>{" "}
//             <a href={`mailto:${profile.email}`} className="text-blue-600 underline">
//               {profile.email}
//             </a>
//           </p>
//           <p className="text-sm">
//             <strong>Phone:</strong>{" "}
//             <a href={`tel:${profile.phone}`} className="text-blue-600 underline">
//               {profile.phone}
//             </a>
//           </p>
//         </div>
//       </header>

//       {/* Education */}
//       <Section title="Education" icon="🎓" bg="bg-gray-50">
//         <ul className="list-disc pl-5 space-y-2">
//           <li>Ph.D. in AI – IISc Bangalore</li>
//           <li>M.Tech in Software Design – IIT Kharagpur</li>
//           <li>B.Tech in CSE – NIT Warangal</li>
//         </ul>
//       </Section>

//       {/* About */}
//       <Section title="About" icon="🧑‍🏫" bg="bg-white">
//         <p>
//           Dr. D.K. Sharma has over <strong>10 years</strong> of experience in academia,
//           specializing in AI and Data Science. He currently serves at{" "}
//           <strong>NIT Jamshedpur</strong>.
//         </p>
//       </Section>

//       {/* Research Interests */}
//       <Section title="Research Interests" icon="🔬" bg="bg-gray-50">
//         <ul className="list-disc pl-5 space-y-2">
//           <li>Machine Learning</li>
//           <li>Natural Language Processing</li>
//           <li>Computer Vision</li>
//           <li>AI Ethics</li>
//         </ul>
//       </Section>

//       {/* Courses */}
//       <Section title="Courses Taught" icon="📚" bg="bg-white">
//         <ul className="list-disc pl-5 space-y-2">
//           <li>DSA</li>
//           <li>Machine Learning</li>
//           <li>Software Engineering</li>
//           <li>Cloud Computing</li>
//         </ul>
//       </Section>

//       {/* Publications */}
//       <Section title="Publications" icon="📝" bg="bg-gray-50">
//         <ul className="list-disc pl-5 space-y-2">
//           <li>"Optimizing ML Algorithms" – IJCS&T</li>
//           <li>"Ethics in AI" – Journal of AI Research</li>
//         </ul>
//       </Section>

//       {/* Projects */}
//       <Section title="Projects & Grants" icon="💡" bg="bg-white">
//         <ul className="list-disc pl-5 space-y-2">
//           <li>"AI for Smart Cities" – Funded by MeitY</li>
//         </ul>
//       </Section>

//       {/* Conferences */}
//       <Section title="Conferences & Workshops" icon="🎤" bg="bg-gray-50">
//         <ul className="list-disc pl-5 space-y-2">
//           <li>ICMLA 2023 – Presenter</li>
//           <li>Workshop on Deep Learning – NITJSR 2022</li>
//         </ul>
//       </Section>

//       {/* Memberships */}
//       <Section title="Professional Memberships" icon="👥" bg="bg-white">
//         <ul className="list-disc pl-5 space-y-2">
//           <li>IEEE Computer Society</li>
//           <li>ACM Member</li>
//         </ul>
//       </Section>

//       {/* Footer */}
//       <footer className="text-center mt-10 py-4 text-sm text-white bg-blue-600 rounded-lg">
//         Feel free to reach out for collaborations or research inquiries.
//       </footer>
//     </div>
//   );
// };

// const Section = ({ title, children, icon, bg }) => (
//   <section className={`${bg} my-6 p-6 rounded-lg shadow`}>
//     <h2 className="text-xl font-semibold mb-3 text-blue-700">
//       {icon} {title}
//     </h2>
//     {children}
//   </section>
// );

// export default Home;




import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiAward, FiBook, FiCode, FiUsers } from "react-icons/fi";

const Home = () => {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/user`);
        console.log("Fetched profile:", res.data); 
        setProfile(res.data);
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };

    fetchProfile();
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const headerVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    }
  };

  return (
    <motion.div 
      className="max-w-6xl mx-auto px-4 py-10"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Header Section */}
      <motion.header 
        className="bg-white p-6 rounded-xl shadow-lg flex flex-col md:flex-row gap-6 items-center"
        variants={headerVariants}
      >
        <motion.img
          src={profile.profilePicture || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"}
          alt={profile.name}
          className="w-48 h-48 md:w-60 md:h-60 rounded-xl  shadow-lg"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        />
        
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold text-gray-800">
            {profile.name?.split(" ")[0]}{" "}
            <span className="text-blue-600">{profile.name?.split(" ")[1]}</span>
          </h1>
          <p className="text-lg text-gray-600 mb-4">{profile.position}</p>
          
          <div className="flex items-center gap-2 text-sm mb-1">
            <FiMail className="text-blue-500" />
            <a href={`mailto:${profile.email}`} className="text-blue-600 hover:underline">
              {profile.email}
            </a>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <FiPhone className="text-blue-500" />
            <a href={`tel:${profile.phone}`} className="text-blue-600 hover:underline">
              {profile.phone}
            </a>
          </div>
        </motion.div>
      </motion.header>

      {/* Education */}
      <Section 
        title="Education" 
        icon={<FiAward className="text-blue-500" />} 
        bg="bg-gray-50"
        variants={itemVariants}
      >
        <motion.ul 
          className="list-disc pl-5 space-y-2"
          variants={containerVariants}
        >
          <motion.li variants={itemVariants}>Ph.D. in AI – IISc Bangalore</motion.li>
          <motion.li variants={itemVariants}>M.Tech in Software Design – IIT Kharagpur</motion.li>
          <motion.li variants={itemVariants}>B.Tech in CSE – NIT Warangal</motion.li>
        </motion.ul>
      </Section>

      {/* About */}
      <Section 
        title="About" 
        icon={<FiUsers className="text-blue-500" />} 
        bg="bg-white"
        variants={itemVariants}
      >
        <motion.p variants={itemVariants}>
          {profile.about}
        </motion.p>
      </Section>

      {/* Research Interests */}
      <Section 
        title="Research Interests" 
        icon={<FiCode className="text-blue-500" />} 
        bg="bg-gray-50"
        variants={itemVariants}
      >
        <motion.ul 
          className="list-disc pl-5 space-y-2"
          variants={containerVariants}
        >
          <motion.li variants={itemVariants}>Machine Learning</motion.li>
          <motion.li variants={itemVariants}>Natural Language Processing</motion.li>
          <motion.li variants={itemVariants}>Computer Vision</motion.li>
          <motion.li variants={itemVariants}>AI Ethics</motion.li>
        </motion.ul>
      </Section>

      {/* Courses */}
      <Section 
        title="Courses Taught" 
        icon={<FiBook className="text-blue-500" />} 
        bg="bg-white"
        variants={itemVariants}
      >
        <motion.ul 
          className="list-disc pl-5 space-y-2"
          variants={containerVariants}
        >
          <motion.li variants={itemVariants}>DSA</motion.li>
          <motion.li variants={itemVariants}>Machine Learning</motion.li>
          <motion.li variants={itemVariants}>Software Engineering</motion.li>
          <motion.li variants={itemVariants}>Cloud Computing</motion.li>
        </motion.ul>
      </Section>

      {/* Publications */}
      <Section 
        title="Publications" 
        icon={<FiBook className="text-blue-500" />} 
        bg="bg-gray-50"
        variants={itemVariants}
      >
        <motion.ul 
          className="list-disc pl-5 space-y-2"
          variants={containerVariants}
        >
          <motion.li variants={itemVariants}>"Optimizing ML Algorithms" – IJCS&T</motion.li>
          <motion.li variants={itemVariants}>"Ethics in AI" – Journal of AI Research</motion.li>
        </motion.ul>
      </Section>

      {/* Projects */}
      <Section 
        title="Projects & Grants" 
        icon={<FiCode className="text-blue-500" />} 
        bg="bg-white"
        variants={itemVariants}
      >
        <motion.ul 
          className="list-disc pl-5 space-y-2"
          variants={containerVariants}
        >
          <motion.li variants={itemVariants}>"AI for Smart Cities" – Funded by MeitY</motion.li>
        </motion.ul>
      </Section>

      {/* Conferences */}
      <Section 
        title="Conferences & Workshops" 
        icon={<FiUsers className="text-blue-500" />} 
        bg="bg-gray-50"
        variants={itemVariants}
      >
        <motion.ul 
          className="list-disc pl-5 space-y-2"
          variants={containerVariants}
        >
          <motion.li variants={itemVariants}>ICMLA 2023 – Presenter</motion.li>
          <motion.li variants={itemVariants}>Workshop on Deep Learning – NITJSR 2022</motion.li>
        </motion.ul>
      </Section>

      {/* Memberships */}
      <Section 
        title="Professional Memberships" 
        icon={<FiUsers className="text-blue-500" />} 
        bg="bg-white"
        variants={itemVariants}
      >
        <motion.ul 
          className="list-disc pl-5 space-y-2"
          variants={containerVariants}
        >
          <motion.li variants={itemVariants}>IEEE Computer Society</motion.li>
          <motion.li variants={itemVariants}>ACM Member</motion.li>
        </motion.ul>
      </Section>

      {/* Footer */}
      <motion.footer 
        className="text-center mt-10 py-4 text-sm text-white bg-blue-600 rounded-lg shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        Feel free to reach out for collaborations or research inquiries.
      </motion.footer>
    </motion.div>
  );
};

const Section = ({ title, children, icon, bg, variants }) => (
  <motion.section 
    className={`${bg} my-6 p-6 rounded-xl shadow-md`}
    variants={variants}
    whileHover={{ 
      y: -5,
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
    }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <h2 className="text-xl font-semibold mb-3 text-gray-800 flex items-center gap-2">
      <span className="text-blue-500">{icon}</span>
      <span>{title}</span>
    </h2>
    {children}
  </motion.section>
);

export default Home;