export function ShrimpSVG({ className = "" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 500 500" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Highly stylized abstract shrimp composed of many paths to look like a line drawing */}
      <path d="M220,120 C250,110 320,130 360,180 C410,240 420,330 380,410 C360,450 330,480 300,490" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M230,130 C260,125 315,145 350,190 C395,245 405,320 370,395" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M240,140 C265,138 310,158 340,198 C380,250 390,315 360,380" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      
      {/* Segments */}
      <path d="M300,140 C310,160 305,180 280,190" stroke="currentColor" strokeWidth="5" />
      <path d="M335,165 C345,185 335,210 310,220" stroke="currentColor" strokeWidth="5" />
      <path d="M370,210 C380,230 375,255 345,260" stroke="currentColor" strokeWidth="5" />
      <path d="M395,260 C405,280 400,305 375,310" stroke="currentColor" strokeWidth="5" />
      <path d="M400,315 C410,335 400,360 380,365" stroke="currentColor" strokeWidth="5" />
      <path d="M380,380 C390,400 380,420 360,425" stroke="currentColor" strokeWidth="5" />
      
      {/* Tail */}
      <path d="M300,490 C280,470 270,440 280,410 C290,430 320,440 330,460" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M300,490 C310,500 330,510 350,500 C340,480 340,460 330,460" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
      
      {/* Legs */}
      <path d="M270,220 C240,240 230,280 250,300" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <path d="M300,240 C270,260 260,300 280,320" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <path d="M320,270 C290,290 280,330 300,350" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <path d="M340,300 C310,320 300,360 320,380" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      
      {/* Head details */}
      <path d="M220,120 C180,120 150,150 140,190" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="180" cy="140" r="12" fill="currentColor" />
      <circle cx="180" cy="140" r="16" stroke="currentColor" strokeWidth="2" />
      
      {/* Antennas */}
      <path d="M150,130 C120,80 50,70 10,90" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      <path d="M160,140 C100,100 20,120 10,180" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M140,160 C80,180 30,240 40,320" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <path d="M150,170 C100,200 60,260 70,340" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      
      {/* Small lines for texture */}
      <path d="M300,150 L310,160 M330,180 L340,190 M360,220 L370,230 M380,270 L390,280 M390,320 L395,330 M370,370 L375,380" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function ShellSVG({ className = "" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 500 500" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Stylized scallop shell with many ribs */}
      {/* Base outline */}
      <path d="M250,460 C230,460 210,470 180,450 C190,400 170,380 100,320 C20,240 10,120 60,60 C110,10 200,10 250,30 C300,10 390,10 440,60 C490,120 480,240 400,320 C330,380 310,400 320,450 C290,470 270,460 250,460 Z" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Ribs (Radiating from bottom center) */}
      <path d="M250,430 C250,300 250,150 250,35" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M240,430 C220,300 190,160 160,50" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M260,430 C280,300 310,160 340,50" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      
      <path d="M225,435 C190,310 140,180 90,80" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M275,435 C310,310 360,180 410,80" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      
      <path d="M210,440 C150,330 90,220 40,140" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M290,440 C350,330 410,220 460,140" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      
      <path d="M200,445 C120,360 50,270 15,210" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M300,445 C380,360 450,270 485,210" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      
      <path d="M190,448 C100,390 30,320 10,270" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M310,448 C400,390 470,320 490,270" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />

      {/* Cross horizontal texture curves */}
      <path d="M150,150 C200,130 300,130 350,150" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M100,220 C180,180 320,180 400,220" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M70,300 C150,250 350,250 430,300" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M120,380 C180,340 320,340 380,380" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      
      {/* Base hinge details */}
      <path d="M180,450 C180,480 220,490 250,490 C280,490 320,480 320,450" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M210,465 L210,480 M250,465 L250,490 M290,465 L290,480" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
