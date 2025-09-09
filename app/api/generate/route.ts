import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { careerGoal, experienceLevel } = await request.json();

    if (!careerGoal || !experienceLevel) {
      return NextResponse.json(
        { error: "Missing required fields: careerGoal and experienceLevel" },
        { status: 400 }
      );
    }

    // Enhanced prompt for better AI responses
    const prompt = `You are a world-class career strategist and industry expert with deep knowledge of the Indian tech ecosystem and global opportunities. A person with the experience level of '${experienceLevel}' wants to achieve the career goal: '${careerGoal}'.

Create an ultra-personalized, actionable career roadmap that accounts for the Indian context, remote opportunities, and current industry trends. Make it specific, practical, and inspiring.

Format your response in clean Markdown with the following structure:

# 🎯 Career Roadmap: ${careerGoal}

## 📊 Current Market Analysis
Brief analysis of the role's demand, salary expectations in India, and growth prospects.

## 🗓️ 3-Month Intensive Skill Roadmap

### Month 1: Foundation & Core Skills
**Week 1-2**: [Specific skills with daily learning targets]
**Week 3-4**: [Progressive skill building]

### Month 2: Practical Application
**Week 5-6**: [Hands-on project work]
**Week 7-8**: [Advanced concepts and real-world application]

### Month 3: Specialization & Portfolio
**Week 9-10**: [Role-specific advanced skills]
**Week 11-12**: [Portfolio optimization and interview prep]

## 🚀 High-Impact Project Portfolio
Suggest 3 specific projects with:
- **Project Name & Description**
- **Key Technologies Used**
- **What it demonstrates to employers**
- **Estimated timeline**

## 📚 Curated Learning Resources
- **Free Resources**: Specific YouTube channels, blogs, documentation
- **Paid Courses**: Recommend 2-3 top-rated courses with reasons
- **Books**: Essential reads with why they matter
- **Communities**: Discord servers, Reddit communities, LinkedIn groups

## 💼 Interview Mastery Plan
- **Technical Topics**: Specific areas with sample questions
- **System Design**: Key concepts for this role level
- **Behavioral Stories**: Framework for STAR method responses
- **Mock Interview Sources**: Where to practice

## 🎯 Success Metrics & Milestones
Clear checkpoints to track progress and adjust strategy.

## 💡 Pro Tips for Indian Market
Specific advice for navigating the Indian tech ecosystem, including:
- Best job portals and recruitment strategies
- Networking events and communities
- Salary negotiation tactics
- Remote work opportunities

Be specific, actionable, and motivating. Include actual numbers, timelines, and concrete next steps.`;

    // Get API key from environment variables
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error("GEMINI_API_KEY not found in environment variables");
      // For development, return an enhanced mock response
      const mockResponse = generateEnhancedMockResponse(
        careerGoal,
        experienceLevel
      );
      return NextResponse.json({ roadmap: mockResponse });
    }

    // Make request to Google Gemini API
    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 4096,
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE",
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_MEDIUM_AND_ABOVE",
            },
          ],
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 30000, // 30 second timeout
        }
      );

      const generatedText = response.data.candidates[0].content.parts[0].text;
      return NextResponse.json({ roadmap: generatedText });
    } catch (geminiError: unknown) {
      const error = geminiError as {
        response?: { data?: unknown };
        message?: string;
      };
      console.error("Gemini API error:", error.response?.data || error.message);
      // Fallback to enhanced mock response if Gemini fails
      const mockResponse = generateEnhancedMockResponse(
        careerGoal,
        experienceLevel
      );
      return NextResponse.json({ roadmap: mockResponse });
    }
  } catch (error) {
    console.error("API route error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function generateEnhancedMockResponse(
  careerGoal: string,
  experienceLevel: string
): string {
  return `# 🎯 Career Roadmap: ${careerGoal}

*Personalized for: ${experienceLevel} | Indian Tech Market Focus*

## 📊 Current Market Analysis

**Role Demand**: High demand with 15-20% YoY growth in India
**Salary Range**: ₹4-12 LPA for entry-level, ₹12-30 LPA for mid-level
**Growth Prospects**: Strong trajectory with emerging technologies and digital transformation

## 🗓️ 3-Month Intensive Skill Roadmap

### Month 1: Foundation & Core Skills
**Week 1-2: Programming Fundamentals**
- ✅ Daily coding practice (2-3 hours)
- ✅ Master data structures (arrays, strings, linked lists)
- ✅ Solve 5 easy LeetCode problems daily
- ✅ Learn Git/GitHub basics

**Week 3-4: Advanced Concepts**
- ✅ Trees, graphs, and hash tables
- ✅ Time/space complexity analysis
- ✅ Build first mini-project
- ✅ Join tech communities (Discord/Reddit)

### Month 2: Practical Application
**Week 5-6: Framework Deep-dive**
- ✅ Choose relevant framework (React/Node.js/Spring)
- ✅ Build 2 small projects
- ✅ Learn database basics (SQL/MongoDB)
- ✅ Start contributing to open source

**Week 7-8: System Design Basics**
- ✅ Understand scalability concepts
- ✅ Learn about APIs and microservices
- ✅ Study caching and load balancing
- ✅ Mock system design interviews

### Month 3: Specialization & Portfolio
**Week 9-10: Advanced Technologies**
- ✅ Cloud platforms (AWS/Azure basics)
- ✅ DevOps fundamentals (Docker/CI-CD)
- ✅ Security best practices
- ✅ Performance optimization

**Week 11-12: Interview Preparation**
- ✅ Portfolio website completion
- ✅ Mock interviews (technical + behavioral)
- ✅ Resume optimization
- ✅ LinkedIn profile enhancement

## 🚀 High-Impact Project Portfolio

### 1. Full-Stack E-commerce Platform
**Technologies**: React, Node.js, MongoDB, Payment Gateway
**Demonstrates**: End-to-end development, database design, payment integration
**Timeline**: 3-4 weeks
**Why Important**: Shows complete product development lifecycle

### 2. Real-time Chat Application
**Technologies**: Socket.io, Redis, JWT Authentication
**Demonstrates**: Real-time communication, scalability handling
**Timeline**: 2-3 weeks
**Why Important**: Popular interview question, shows advanced concepts

### 3. Open Source Contribution
**Target**: Popular GitHub repositories in your tech stack
**Demonstrates**: Code collaboration, community involvement
**Timeline**: Ongoing
**Why Important**: Shows initiative and teamwork skills

## 📚 Curated Learning Resources

### Free Resources
- **YouTube**: CodeWithHarry, Akshay Saini, Namaste Dev
- **Blogs**: GeeksforGeeks, Dev.to, Medium tech publications
- **Documentation**: Official framework docs, MDN for web dev

### Paid Courses
- **Udemy**: Colt Steele's Web Developer Bootcamp (₹500-800 on sale)
- **Coursera**: Google Career Certificates (₹3,000/month)
- **Scaler Academy**: For comprehensive mentorship (₹2-4 lakhs)

### Books
- **"Cracking the Coding Interview"** - Essential for technical interviews
- **"Clean Code"** - Best practices and code quality
- **"System Design Interview"** - For mid-level+ positions

### Communities
- **Discord**: Reactiflux, r/webdev, TechWorld with Nana
- **LinkedIn**: Follow industry leaders and join tech groups
- **Reddit**: r/cscareerquestions, r/india, r/developersIndia

## 💼 Interview Mastery Plan

### Technical Topics
- **Data Structures**: Arrays, LinkedLists, Trees, Graphs (80% weightage)
- **Algorithms**: Sorting, searching, DP (70% weightage)
- **System Design**: Basic concepts for entry-level, detailed for mid-level
- **Technology Stack**: Deep dive into your chosen technologies

### Behavioral Stories
Use STAR method for:
- **Challenging project experience**
- **Leadership/teamwork examples**
- **Problem-solving scenarios**
- **Learning from failure stories**

### Mock Interview Sources
- **Pramp**: Free peer-to-peer practice
- **InterviewBit**: Indian-focused platform
- **LeetCode**: Premium for mock interviews
- **Local meetups**: Find through Meetup.com

## 🎯 Success Metrics & Milestones

**Month 1**: 50+ coding problems solved, 1 project completed
**Month 2**: GitHub profile with 3+ projects, 10+ contributions
**Month 3**: 5+ mock interviews, optimized resume, 10+ job applications

## 💡 Pro Tips for Indian Market

### Job Search Strategy
- **Primary Portals**: Naukri.com, LinkedIn, AngelList (startups)
- **Direct Applications**: Company career pages often have better response rates
- **Referrals**: Network through LinkedIn, alumni connections
- **Startup Scene**: BengaluruJobs, HasJob for startup opportunities

### Salary Negotiation
- Research on Glassdoor, PayScale, AmbitionBox
- Always negotiate (10-20% wiggle room is normal)
- Consider total compensation (ESOPs, benefits, learning opportunities)

### Remote Work Opportunities
- **Global Companies**: Stripe, GitLab, Buffer (accepting Indian talent)
- **Indian Remote-first**: Razorpay, Zomato, Swiggy (hybrid/remote roles)
- **Freelancing**: Upwork, Toptal for building initial experience

### Networking Events
- **Meetups**: React Mumbai, Bangalore JS, PyDelhi
- **Conferences**: JSConf India, PyCon India, DevConf
- **Online**: Twitter tech community, LinkedIn tech groups

---

**🚀 Next Steps**: Start with Week 1 goals today. Set up GitHub, solve your first coding problem, and join one tech community. Your journey to ${careerGoal} starts now!

*Remember: Consistency beats intensity. 2 hours daily for 3 months > 8 hours once a week.*`;
}
