import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { X, Mail, Github, Linkedin, Phone, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "./ui/button";

type AboutDrawerProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export function AboutDrawer({ isOpen, onOpenChange }: AboutDrawerProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-xl md:max-w-3xl h-dvh p-0 border-l-0"
      >
        <ScrollArea className="h-full w-full bg-background">
          <div className="container mx-auto max-w-7xl">
            <SheetHeader className="p-6 sticky top-0 bg-background/95 backdrop-blur-sm z-10 flex flex-row justify-between items-center border-b">
              <div>
                <SheetTitle className="text-2xl">About Me</SheetTitle>
                <SheetDescription>Fullstack Software Engineer</SheetDescription>
              </div>
              <SheetClose className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                <X className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                <span className="sr-only">Close</span>
              </SheetClose>
            </SheetHeader>
            <div className="p-6 md:p-8 space-y-8">
              {/* Contact Info */}
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter">
                  NDATSU MAS'UD
                </h2>
                <p className="text-muted-foreground">
                  FCT-Abuja, Nigeria (UTC +01:00)
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 items-center text-sm">
                  <a
                    href="mailto:masudndatsu@gmail.com"
                    className="flex items-center gap-2 hover:text-primary"
                  >
                    <Mail className="h-4 w-4" /> masudndatsu@gmail.com
                  </a>
                  <a
                    href="https://github.com/Masud-Ndatsu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-primary"
                  >
                    <Github className="h-4 w-4" /> Masud-Ndatsu
                  </a>
                  <a
                    href="https://www.linkedin.com/in/mas-ud-ndatsu-2b29831aa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-primary"
                  >
                    <Linkedin className="h-4 w-4" /> mas-ud-ndatsu
                  </a>
                  <span className="flex items-center gap-2">
                    <Phone className="h-4 w-4" /> +2348167133592
                  </span>
                </div>
              </div>

              <Separator />

              {/* Summary */}
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Summary</h3>
                <p className="text-muted-foreground">
                  Highly skilled Full Stack Developer with 5 years of experience
                  designing and deploying modern web applications and scalable
                  backend services. Proficient in developing RESTful and
                  event-driven architectures using technologies like NestJS,
                  PostgreSQL, Prisma, MongoDB, and RabbitMQ. Experienced in
                  building secure, production-ready APIs, integrating
                  third-party services such as Stripe and Paystack, and working
                  with CI/CD pipelines and containerized environments.
                  Passionate about clean code, system design, and performance
                  optimization.
                </p>
              </div>

              <Separator />

              {/* Technical Skills */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  <div className="w-full font-semibold text-sm">Languages:</div>
                  {["TypeScript", "JavaScript", "Solidity", "Python"].map(
                    (skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    )
                  )}

                  <div className="w-full mt-2 font-semibold text-sm">
                    Frameworks & Tools:
                  </div>
                  {[
                    "NestJS",
                    "Node.js",
                    "Express",
                    "Fastify",
                    "Sequelize",
                    "Prisma",
                    "Mongoose",
                    "Socket.IO",
                    "Ether.js",
                  ].map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}

                  <div className="w-full mt-2 font-semibold text-sm">Databases:</div>
                  {["PostgreSQL", "MongoDB", "MySQL/MariaDB"].map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}

                  <div className="w-full mt-2 font-semibold text-sm">DevOps:</div>
                  {["Docker", "Kubernetes", "CI/CD", "Jenkins"].map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}

                  <div className="w-full mt-2 font-semibold text-sm">
                    Messaging/Queueing:
                  </div>
                  {["RabbitMQ", "BullMQ"].map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}

                  <div className="w-full mt-2 font-semibold text-sm">
                    Cloud & Integrations:
                  </div>
                  {[
                    "AWS",
                    "Firebase",
                    "Cloudinary",
                    "Stripe",
                    "Paystack",
                  ].map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}

                  <div className="w-full mt-2 font-semibold text-sm">
                    Blockchain Tools:
                  </div>
                  {["Ether.js", "Infura", "Alchemy Web3"].map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Professional Experience */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold">
                  Professional Experience
                </h3>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold">Oaks Intelligence Limited</h4>
                  <p className="font-medium text-muted-foreground">
                    Backend Engineer | Remote | Sep 2024 – Present
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-sm">
                    <li>
                      Developed and maintained Carbon Adjust and HASIP IoT
                      Platform — enterprise-grade systems focused on carbon
                      tracking, device management, and secure transaction
                      processing.
                    </li>
                    <li>
                      Architected a 5-service microservices system (API Gateway,
                      User, Product, Payment, Notifications) using NestJS,
                      PostgreSQL, Prisma, and RabbitMQ, ensuring scalability and
                      modularity.
                    </li>
                    <li>
                      Implemented Stripe-based payment processing with
                      multi-currency VAT support, cryptographic webhook
                      verification, and event-driven transaction handling.
                    </li>
                    <li>
                      Designed JWT + 2FA authentication, RBAC, and session
                      management with Redis, improving security and system
                      reliability.
                    </li>
                    <li>
                      Integrated smart device linking via IoT messaging, enabling
                      seamless data communication between devices and user
                      systems.
                    </li>
                    <li>
                      Built analytics and monitoring pipelines to track energy
                      consumption, payments, and real-time event flow across
                      distributed systems.
                    </li>
                    <li>
                      Collaborated cross-functionally with design, energy data,
                      and payment teams to ensure performance, compliance, and
                      scalability across projects.
                    </li>
                  </ul>
                  <div className="pl-5 pt-2">
                    <h5 className="font-semibold text-sm">Carbon Adjust:</h5>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-2 text-sm">
                      <li>
                        Developed robust APIs for home occupant grant
                        applications and wallet transactions, enhancing user
                        experience and transaction efficiency.
                      </li>
                      <li>
                        Built endpoints for energy tracking and carbon offset
                        calculations, improving data accuracy and environmental
                        assessment.
                      </li>
                      <li>
                        Implemented role-based access control using NestJS
                        Guards, strengthening data protection and user
                        authentication.
                      </li>
                      <li>
                        Engineered Stripe virtual card issuance and wallet
                        funding flow, securing and simplifying financial
                        transactions.
                      </li>
                      <li>
                        Designed a multi-tier subscription and token-based system
                        (FREE, SMALL, MEDIUM, LARGE) with FIFO token consumption
                        and automated renewals, increasing operational
                        efficiency.
                      </li>
                      <li>
                        Built a complex MongoDB architecture with
                        multi-collection relationships, transaction management,
                        and optimized indexes for performance and integrity.
                      </li>
                      <li>
                        Integrated VAT-compliant financial flows with mock payment
                        processors to ensure smooth and regulated transactions.
                      </li>
                      <li>
                        Automated cron jobs for token refresh, monthly resets,
                        and subscription renewals, reducing manual workload.
                      </li>
                      <li>
                        Implemented API rate limiting, usage tracking, and
                        real-time analytics with custom NestJS guards and
                        decorators.
                      </li>
                      <li>
                        Enhanced overall system reliability through strict
                        validation, rollback mechanisms, and optimized
                        aggregation queries.
                      </li>
                      <li>
                        <Button
                          variant="link"
                          asChild
                          className="p-0 h-auto text-sm"
                        >
                          <a
                            href="https://carbon-adjust.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1"
                          >
                            Live project{" "}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </Button>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold">FreePass Ltd</h4>
                  <p className="font-medium text-muted-foreground">
                    Fullstack Engineer | Remote | Jan 2025 – Mar 2025
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-sm">
                    <li>
                      Developed merchant onboarding module with email
                      notification support.
                    </li>
                    <li>
                      Built the settings module on auth service for managing
                      business and team member profiles.
                    </li>
                    <li>
                      Implemented merchant service agreement flow and document
                      generation module for compliance service.
                    </li>
                    <li>
                      Initiated and developed the content-catalogue system to
                      track merchant storage on AWS S3.
                    </li>
                    <li>
                      Utilized NestJS, TypeScript, MongoDB, Mongoose, Next.js,
                      and Docker for AWS ECR deployment.
                    </li>
                    <li>
                      Built a modern frontend using Next.js, Zustand, TanStack
                      Query, and TanStack Table to manage these features.
                    </li>
                    <li>
                      Implemented multi-step modal forms, data tables, optimized
                      search inputs, and image upload components
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold">Tclassified.com</h4>
                  <p className="font-medium text-muted-foreground">
                    Fullstack Engineer | Remote | Jun 2024 – Oct 2024
                  </p>
                  <div className="pl-5 pt-2">
                    <h5 className="font-semibold text-sm">
                      Quadloop v2 Development:
                    </h5>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-2 text-sm">
                      <li>
                        Designed a dynamic product management form and referral
                        system.
                      </li>
                      <li>Built dashboards for user and admin analytics.</li>
                      <li>
                        Integrated social platforms (TikTok, WhatsApp) and SMS
                        notifications via Termii API.
                      </li>
                    </ul>
                  </div>
                  <div className="pl-5 pt-2">
                    <h5 className="font-semibold text-sm">User Management System:</h5>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-2 text-sm">
                      <li>
                        Developed a multi-tenant backend using Sequelize and
                        Node.js.
                      </li>
                      <li>
                        Built a React-based frontend with custom role &
                        permission logic.
                      </li>
                      <li>
                        Applied ESLint and strict typing rules for code quality.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold">Butler</h4>
                  <p className="font-medium text-muted-foreground">
                    Backend Engineer | Remote | Jan 2024 – Jul 2024
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-sm">
                    <li>
                      Developed scalable REST APIs for user and order services
                      using NestJS.
                    </li>
                    <li>Implemented JWT-based authentication and RBAC.</li>
                    <li>Managed PostgreSQL with Prisma ORM.</li>
                    <li>Built CI/CD pipelines for Dockerized deployment.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold">Tens Global Systems</h4>
                  <p className="font-medium text-muted-foreground">
                    Backend Engineer | Remote | May 2023 – Nov 2023
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-sm">
                    <li>
                      Built a real-time customer support system using Socket.IO
                      and Node ExpressJS.
                    </li>
                    <li>
                      Integrated Paystack for payments and Cloudinary for media
                      storage.
                    </li>
                    <li>
                      Enhanced MongoDB query performance through schema
                      optimization.
                    </li>
                  </ul>
                </div>
              </div>

              <Separator />

              {/* Projects */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold">Projects</h3>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold">
                    Ten Dollar (Contract Based)
                  </h4>
                  <p className="font-medium text-muted-foreground">Aug 2024</p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-sm">
                    <li>
                      Created a backend for a talent showcasing and staking
                      platform.
                    </li>
                    <li>
                      Technologies: NestJS, MariaDB, Prisma, Cloudinary, FCM.
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold">iGent (Contract Based)</h4>
                  <p className="font-medium text-muted-foreground">Jan 2024</p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-sm">
                    <li>
                      Developed backend services for a real estate listing
                      platform.
                    </li>
                    <li>Technologies: NestJS, PostgreSQL, Prisma, Cloudinary.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold">
                    Packer Logistics (Contract Based)
                  </h4>
                  <p className="font-medium text-muted-foreground">Jul 2023</p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-sm">
                    <li>
                      Built a real-time logistics communication service using
                      Socket.IO.
                    </li>
                    <li>
                      Implemented Google Maps API for real-time tracking and
                      pricing.
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold">NotePx (Contract Based)</h4>
                  <p className="font-medium text-muted-foreground">April 2023</p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 text-sm">
                    <li>
                      Developed REST APIs for managing machine maintenance and
                      safety operations.
                    </li>
                    <li>Used Joi for request validation and documentation.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
