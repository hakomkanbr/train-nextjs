

export default function AboutLayout({ children }: LayoutProps<"/">) {
    return (
        <main>
            <div className="border bg-zinc-50 px-4 py-2 +">
                <h5 className="text-black">about layout</h5>
                {children}
            </div>
        </main>
    );
}
