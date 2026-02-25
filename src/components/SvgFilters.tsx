export function SvgFilters() {
    return (
        <svg style={{ width: 0, height: 0, position: 'absolute' }} aria-hidden="true" focusable="false">
            <defs>
                <linearGradient id="glossy-primary" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3370C2" />
                    <stop offset="50%" stopColor="#004AAD" />
                    <stop offset="100%" stopColor="#002A66" />
                </linearGradient>
            </defs>
        </svg>
    );
}
