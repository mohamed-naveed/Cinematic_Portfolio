import Image from 'next/image';
import VideoIntro from '../components/VideoIntro';
import ProjectCard from '../components/ProjectCard';
import TimelineCard from '../components/TimelineCard';
import CertificateCard from '../components/CertificateCard';
import AchievementCard from '../components/AchievementCard';
import ContactSection from '../components/ContactSection';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.mainContainer}>
      {/* 2-Column Split Video Hero Intro */}
      <VideoIntro />

      {/* About Section */}
      <section className={styles.aboutSection} id="about-section">
        <div className={styles.aboutGrid}>
          {/* Biography details */}
          <div className={styles.bioCard}>
            <span className={styles.sectionTag}>Overview</span>
            <h2 className={styles.sectionTitle}>Professional Summary</h2>
            <div className={styles.bioContainer}>
              <p className={styles.bioText}>
                Enthusiastic Computer Science undergraduate with strong foundations in software development and programming, seeking an entry level Software Engineer/Developer role.
              </p>
              <p className={styles.bioText}>
                Proficient in Python, JavaScript, Flask, React, MongoDB, and MySQL, with hands-on project experience in designing and developing software solutions. Passionate about learning new technologies, solving complex problems, and collaborating in team oriented environments to build reliable, scalable, and efficient software applications.
              </p>
            </div>

            {/* Hero Actions & Stats Row */}
            <div className={styles.actionStatsGroup}>
              {/* Action Buttons */}
              <div className={styles.actionButtons}>
                <a href="#projects-section" className={styles.primaryActionBtn}>
                  <svg className={styles.btnIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="2" y1="20" x2="22" y2="20" />
                    <line x1="12" y1="17" x2="12" y2="20" />
                  </svg>
                  View Work
                </a>

                <a href="mailto:mohamednaveed7401@gmail.com" className={styles.secondaryActionBtn}>
                  <svg className={styles.btnIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  Contact Me
                </a>
              </div>

              {/* Stats Counters */}
              <div className={styles.statsContainer}>
                <div className={styles.statBox}>
                  <span className={styles.statNumber}>4+</span>
                  <span className={styles.statLabel}>PROJECTS</span>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statNumber}>8.0</span>
                  <span className={styles.statLabel}>CGPA</span>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statNumber}>5+</span>
                  <span className={styles.statLabel}>CERTIFICATIONS</span>
                </div>
              </div>
            </div>
          </div>

          {/* Glassmorphic Profile Card */}
          <div className={styles.imageCard}>
            {/* Animated Glow Border */}
            <div className={styles.cardGlowBorder} />

            {/* Floating Badges */}
            {/* 1. Python Badge (Top Right) */}
            <div className={`${styles.floatingBadge} ${styles.badgePython}`} title="Python">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2c-5.522 0-5 1.5-5 3v2h5v1H7c-2 0-3 1.25-3 3.5s1 3.5 3 3.5h1v-1.5c0-1.5 1-2.5 2.5-2.5h4.5c1.5 0 2.5-1 2.5-2.5V6c0-1.5-.478-3-5.5-3H12z" fill="#387eb8" />
                <path d="M12 22c5.522 0 5-1.5 5-3v-2h-5v-1h5c2 0 3-1.25 3-3.5s-1-3.5-3-3.5h-1v1.5c0 1.5-1 2.5-2.5 2.5H9c-1.5 0-2.5 1-2.5 2.5V18c0 1.5.478 3 5.5 3h1z" fill="#ffe052" />
              </svg>
            </div>

            {/* 2. Database Server Badge (Middle Left) */}
            <div className={`${styles.floatingBadge} ${styles.badgeDatabase}`} title="Databases (MongoDB & MySQL)">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
              </svg>
            </div>

            {/* 3. React Atom Badge (Bottom Left) */}
            <div className={`${styles.floatingBadge} ${styles.badgeReact}`} title="React.js">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <ellipse cx="12" cy="12" rx="11" ry="4.2" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(0 12 12)" />
                <ellipse cx="12" cy="12" rx="11" ry="4.2" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="11" ry="4.2" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(120 12 12)" />
                <circle cx="12" cy="12" r="2" fill="#00d8ff" />
              </svg>
            </div>

            {/* 4. Laptop Badge (Bottom Center/Right) */}
            <div className={`${styles.floatingBadge} ${styles.badgeLaptop}`} title="Software Engineering">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="2" y1="20" x2="22" y2="20" />
                <line x1="12" y1="17" x2="12" y2="20" />
              </svg>
            </div>

            {/* 5. Lightning Badge (Middle Right) */}
            <div className={`${styles.floatingBadge} ${styles.badgeLightning}`} title="FastAPI & Flask Performance">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1" strokeLinejoin="round" />
              </svg>
            </div>

            <div className={styles.imageWrapper}>
              <Image
                className={styles.profileImage}
                src="/Profile.jpeg"
                alt="Mohamad Naveed H"
                width={600}
                height={600}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section className={styles.skillsSection} id="skills-section">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Technical Skills</span>
          <h2 className={styles.sectionTitle}>My Tech Stack</h2>
          <p className={styles.sectionDesc}>
            Technologies and tools I work with to bring ideas to life.
          </p>
        </div>

        <div className={styles.skillsGrid}>
          {/* Card 1: Languages */}
          <div className={styles.skillCategoryCard}>
            <div className={styles.skillCategoryHeader}>
              <div className={styles.skillCategoryIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="2" y1="20" x2="22" y2="20" />
                  <line x1="12" y1="17" x2="12" y2="20" />
                </svg>
              </div>
              <h3 className={styles.skillCategoryTitle}>Languages</h3>
            </div>

            <div className={styles.skillItem}>
              <div className={styles.skillInfo}>
                <span className={styles.skillName}>Python</span>
                <span className={styles.skillPct}>90%</span>
              </div>
              <div className={styles.skillBar}>
                <div className={styles.skillFill} style={{ width: '90%' }} />
              </div>
            </div>

            <div className={styles.skillItem}>
              <div className={styles.skillInfo}>
                <span className={styles.skillName}>JavaScript</span>
                <span className={styles.skillPct}>85%</span>
              </div>
              <div className={styles.skillBar}>
                <div className={styles.skillFill} style={{ width: '85%' }} />
              </div>
            </div>
          </div>

          {/* Card 2: Frameworks */}
          <div className={styles.skillCategoryCard}>
            <div className={styles.skillCategoryHeader}>
              <div className={styles.skillCategoryIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </div>
              <h3 className={styles.skillCategoryTitle}>Frameworks</h3>
            </div>

            <div className={styles.skillItem}>
              <div className={styles.skillInfo}>
                <span className={styles.skillName}>Flask</span>
                <span className={styles.skillPct}>85%</span>
              </div>
              <div className={styles.skillBar}>
                <div className={styles.skillFill} style={{ width: '85%' }} />
              </div>
            </div>

            <div className={styles.skillItem}>
              <div className={styles.skillInfo}>
                <span className={styles.skillName}>React</span>
                <span className={styles.skillPct}>80%</span>
              </div>
              <div className={styles.skillBar}>
                <div className={styles.skillFill} style={{ width: '80%' }} />
              </div>
            </div>
          </div>

          {/* Card 3: Databases */}
          <div className={styles.skillCategoryCard}>
            <div className={styles.skillCategoryHeader}>
              <div className={styles.skillCategoryIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                  <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
                </svg>
              </div>
              <h3 className={styles.skillCategoryTitle}>Databases</h3>
            </div>

            <div className={styles.skillItem}>
              <div className={styles.skillInfo}>
                <span className={styles.skillName}>MongoDB</span>
                <span className={styles.skillPct}>80%</span>
              </div>
              <div className={styles.skillBar}>
                <div className={styles.skillFill} style={{ width: '80%' }} />
              </div>
            </div>

            <div className={styles.skillItem}>
              <div className={styles.skillInfo}>
                <span className={styles.skillName}>MySQL</span>
                <span className={styles.skillPct}>75%</span>
              </div>
              <div className={styles.skillBar}>
                <div className={styles.skillFill} style={{ width: '75%' }} />
              </div>
            </div>
          </div>

          {/* Card 4: Tools & Platforms */}
          <div className={styles.skillCategoryCard}>
            <div className={styles.skillCategoryHeader}>
              <div className={styles.skillCategoryIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
              </div>
              <h3 className={styles.skillCategoryTitle}>Tools & Platforms</h3>
            </div>

            <div className={styles.skillBadges}>
              <span className={styles.skillBadge}>GitHub</span>
              <span className={styles.skillBadge}>Figma</span>
              <span className={styles.skillBadge}>Visual Studio</span>
              <span className={styles.skillBadge}>FastAPI</span>
              <span className={styles.skillBadge}>Vite</span>
              <span className={styles.skillBadge}>Arduino</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className={styles.projectsSection} id="projects-section">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Selected Projects</span>
          <h2 className={styles.sectionTitle}>Featured Engineering Work</h2>
        </div>

        <div className={styles.projectsGrid}>

          <ProjectCard
            title="AutoTrace AI"
            year="2026"
            subtitle="AI-Driven Cost Estimation & Tracking System"
            bullets={[
              "Developed a full stack AI driven cost estimation platform that accurately predicts project expenses based on location, area type, and structural complexity.",
              "Engineered a scalable FastAPI and MongoDB backend to execute AI agent pipelines, generating detailed \"Cost DNA\" profiles for transparent estimate breakdowns.",
              "Built an interactive React.js frontend to enhance user experience, providing seamless visualization of project estimates and centralized project management."
            ]}
            techTags={["Python", "FastAPI", "React.js", "Vite", "MongoDB", "Machine Learning", "Geo-Mapping (Leaflet & MapLibre GL)"]}
            imageSrc="/img-autotrace.png"
            githubUrl="https://github.com/mohamed-naveed"
          />

          <ProjectCard
            title="GuardianAI"
            year="2025"
            subtitle="Unified AI Safety & Recovery System for Mass Gatherings"
            bullets={[
              "Developed an AI driven system integrating face, object, emotion, and audio analysis for real time public safety monitoring.",
              "Implemented ArcFace, DeepFace, YOLOv8, and Librosa models in a Flask backend with automated image processing and alert generation.",
              "Designed an interactive React dashboard for live detection and rapid incident response in large scale crowd environments."
            ]}
            techTags={["AI", "Python", "Flask", "ArcFace", "DeepFace", "YOLOv8", "Librosa", "React"]}
            imageSrc="/img-guardian.png"
            githubUrl="https://github.com/mohamed-naveed"
          />

          <ProjectCard
            title="VedantX"
            year="2025"
            subtitle="A Blockchain Based Ayurvedic Traceability System"
            bullets={[
              "Developed a blockchain based Ayurvedic traceability system ensuring transparent farm to shelf tracking and geo tagging.",
              "Integrated AI and QR hologram verification for real time authenticity checks and counterfeit prevention.",
              "Enhanced consumer trust with 3D journey visualization and offline SMS based verification for rural accessibility."
            ]}
            techTags={["Blockchain", "Python", "AI", "QR Code", "Geo tagging", "SMS Integration"]}
            imageSrc="/img-vedantx.png"
            githubUrl="https://github.com/mohamed-naveed"
          />

          <ProjectCard
            title="Smart Traffic Diversion System"
            year="2024"
            subtitle="IoT-based Congestion Management & Diversion System"
            bullets={[
              "Developed an IoT based Smart Traffic Diversion System using ESP32, PIR sensors, and LCD display to monitor real time traffic density.",
              "Implemented dynamic signal control and route diversion alerts using data driven algorithms.",
              "Improved traffic flow and road safety by providing real time congestion insights."
            ]}
            techTags={["IoT", "Arduino Uno", "PIR Sensors", "Embedded C"]}
            imageSrc="/img-traffic.png"
            githubUrl="https://github.com/mohamed-naveed"
          />

        </div>
      </section>

      {/* Education Timeline */}
      <section className={styles.educationSection} id="education-section">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Education</span>
          <h2 className={styles.sectionTitle}>Academic Journey</h2>
        </div>

        <div className={styles.timeline}>
          <TimelineCard
            year="2022 — 2026"
            title="Agni College of Technology"
            sub="Bachelors of Computer Science and Engineering - 8.0 CGPA"
          />
          <TimelineCard
            year="2021 — 2022"
            title="Nellai Nadar Matriculation Higher Secondary School"
            sub="Higher Secondary School (XII - HSC) - 79%"
          />
          <TimelineCard
            year="2019 — 2020"
            title="Nellai Nadar Matriculation Higher Secondary School"
            sub="Secondary School (X - SSLC) - 61%"
          />
        </div>
      </section>

      {/* Certificates & Achievements */}
      <section className={styles.certsAchievementsSection} id="achievements-section">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Recognition</span>
            <h2 className={styles.sectionTitle}>Certificates & Achievements</h2>
            <p className={styles.sectionDesc}>
              Credentials earned through continuous learning and competitive excellence.
            </p>
          </div>

          {/* Certificates Bento Grid */}
          <h3 className={styles.caSubHeading}>📜 Certificates</h3>
          <div className={styles.credGrid}>
            <CertificateCard
              logo="🐍"
              platform="SkillRack"
              title="Python 3.x Programming"
              desc="Complete programming course covering Python fundamentals to advanced concepts"
            />
            <CertificateCard
              logo="🤖"
              platform="YBI Foundations"
              title="Data Science & Machine Learning"
              desc="Foundations of data analysis, ML algorithms, and predictive modeling"
            />
            <CertificateCard
              logo="📘"
              platform="Udemy"
              title="Python for Beginners"
              desc="Entry-level Python programming with hands-on projects and exercises"
            />
            <CertificateCard
              logo="🗄️"
              platform="Great Learning"
              title="MySQL Basics"
              desc="Database fundamentals, SQL queries, and relational data management"
            />
            <CertificateCard
              logo="🎨"
              platform="Great Learning"
              title="UI/UX for Beginners"
              desc="User interface design principles, wireframing, prototyping, and user experience research"
            />
          </div>

          {/* Achievements Spotlight */}
          <h3 className={styles.caSubHeading}>🏆 Achievements</h3>
          <div className={styles.awardSection}>
            <AchievementCard
              badge="🥇"
              year="2025"
              type="National Finalist"
              title="Ujjain Mahakumbh Hackathon"
              desc="Received a Certificate of Appreciation and Finalist Recognition at the Ujjain Mahakumbh Hackathon 2025, a national level technology challenge organized by the Department of Science & Technology, Government of Madhya Pradesh."
            />
            <AchievementCard
              badge="🎯"
              year="2025"
              type="Shortlisted"
              title="Smart India Hackathon (SIH)"
              desc="Shortlisted for SIH 2025 for developing an innovative tech driven solution addressing real world challenges."
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Cinematic Footer */}
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          © {new Date().getFullYear()} Mohamad Naveed H. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
