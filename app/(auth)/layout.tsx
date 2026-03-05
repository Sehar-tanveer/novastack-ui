export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-primary/5 p-12 lg:flex">
        <span className="text-xl font-semibold text-primary">NovaStack</span>
        <div>
          <blockquote className="text-lg text-muted-foreground">
            &ldquo;A design system that scales with your product and your team.&rdquo;
          </blockquote>
        </div>
      </div>
      <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
