import { aboutStats } from '../../data/content';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionHeader } from '../ui/SectionHeader';

export function About() {
  return (
    <AnimatedSection id="about" className="py-24 md:py-32 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          <div className="lg:col-span-3">
            <SectionHeader
              label="About"
              title="Engineering-minded builder with a focus on real software."
            />
            <div className="space-y-5 text-text-secondary leading-relaxed text-base md:text-lg">
              <p>
                I&apos;m a Computer Science and Engineering graduate with one year of professional
                experience as a Software Engineer Trainee at Cisco. My work focused on Python
                automation, CI/CD workflows, cloud-native deployments, and improving the reliability
                of software delivery processes.
              </p>
              <p>
                At Cisco, I developed automation scripts for ECR and Dockerfile-related workflows,
                automated Git and pull-request processes, integrated Jenkins pipelines, and supported
                deployments using Harness, Kubernetes, and Helm. I also performed deployment
                validation and troubleshooting with test clients, Grafana dashboards, and Kibana logs.
              </p>
              <p>
                I enjoy simplifying repetitive engineering work through automation and using AI
                coding assistants thoughtfully for code generation, debugging, refactoring, and review.
                I continue to strengthen my Python, SQL, software engineering, and cloud-native
                fundamentals while building practical projects.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="group p-6 rounded-2xl border-subtle bg-bg-card/50 hover:bg-bg-card hover:border-white/[0.12] transition-all duration-300"
                >
                  <p className="text-2xl md:text-3xl font-semibold text-text mb-1 group-hover:text-gradient-accent transition-all">
                    {stat.value}
                  </p>
                  <p className="text-sm text-text-secondary">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
