import {
  Component,
  OnInit,
  AfterViewInit,
  ViewChildren,
  ViewChild,
  ElementRef,
  QueryList,
  HostListener,
  Renderer2
} from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgForOf, NgClass, NgIf, NgStyle } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
declare var google: any;
@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.less'],
  imports: [NgForOf, NgClass, NgIf, ReactiveFormsModule, RouterModule]
})

export class HomeComponent implements OnInit, AfterViewInit {
  heroImages: string[] = [
    'https://images.pexels.com/photos/29285212/pexels-photo-29285212/free-photo-of-majestic-waterfall-in-the-sahyadri-mountains.jpeg?',
    'https://images.unsplash.com/photo-1692626453173-7af2d5b64426?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2FoeWFkcml8ZW58MHx8MHx8fDA%3D',
    'https://images.pexels.com/photos/27877683/pexels-photo-27877683/free-photo-of-a-waterfall-is-seen-from-the-top-of-a-mountain.jpeg?'
  
    
  ];
  
  
  contactForm: FormGroup;
  formSubmitted = false;
  subjectOptions = ['General Inquiry', 'Upcoming Trek'];
  trekOptions = ['Rajgad', 'Torna', 'Korigad', 'Harishchandragad'];
  currentHeroSlide = 0;

  explorersCount = 1200;
  adventuresCount = 75;
  destinationsCount = 34;
  communityCount = 3200;
  currentImageIndex = 0;
  currentIndex = 0;
  currentUpcomingIndex = 0;
  currentUpcomingImageIndex = 0;
  

  treks: any[] = [
  {
    title: 'Shreemant Rajgad Trek',
    name: 'Rajgad',
    image: 'assets/rajgad/rajgad.jpeg',
    trekkers: 80,
    description: 'One of our most memorable treks, Rajgad truly lived up to its name — majestic and royal. From misty climbs to campfire laughs, this trek gave us everything a nature lover could ask for.',
    location: 'Pune District, Maharashtra',
    history: '',
    experiences: [
      'A thrilling ascent through dense greenery with frequent glimpses of the fort above',
      'Tents pitched at Padmavati Machi with a golden sunset and chilly night breeze',
      'Explored Balekilla with awe — the panoramic view left everyone speechless',
      'Early morning fog rolling over the fort walls felt like walking in the clouds',
      'Strong group bonding through team games, shared meals, and singing under the stars'
    ],
    rating: 4.9,
    gallery: [
      'assets/rajgad/image_1.jpg',
      'assets/rajgad/image_2.jpg',
      'assets/rajgad/image_3.jpg',
      'assets/rajgad/image_4.jpg'
    ]
  },
  {
    title: 'Torna Fort Trek',
    name: 'Torna',
    image: 'assets/torna/torna.jpg',
    trekkers: 73,
    description: 'Our Torna adventure was packed with raw nature, fort trails, and powerful energy. The trail was steep, but every step felt rewarding.',
    location: 'Velhe Taluka, Pune District, Maharashtra',
    history: '',
    experiences: [
      'Challenging uphill hike with stunning Sahyadri valley views',
      'Trail filled with monsoon-blooming wildflowers and cool breeze',
      'Group chants echoed through the fort entrance – gave goosebumps!',
      'Enjoyed fresh mango pickles and bhakri at the summit with locals',
      'Captured amazing drone shots with clouds rolling below us'
    ],
    rating: 4.8,
    gallery: [
       'assets/torna/image_3.jpg',
      'assets/torna/image_1.jpg',
      'assets/torna/image_2.jpg',
     
    ],
    moments: [
      'Unexpected rain that led to a full team dance in the middle of the trail',
      'Heartfelt team talk on Zunjar Machi — perfect end to the climb',
      'Spontaneous hike extension to Budhla Machi for photo sessions'
    ],
    reflections: [
      'This was the most powerful climb so far — felt like we conquered something bigger than just a fort.',
      'Torna gave us silence, strength, and bonding — just what we needed.',
      'If Rajgad is royal, Torna is raw — wild, spiritual, and rewarding!'
    ]
  },
  {
    title: 'Harishchandragad Trek',
    name: 'Harishchandragad',
    image: 'assets/harishchandrag.jpeg',
    trekkers: 88,
    description: 'This trek had everything — breathtaking cliffs, thrilling climbs, and soulful moments under the stars.',
    location: 'Ahmednagar District, Maharashtra',
    history: '',
    experiences: [
      'Reached Konkan Kada at sunset — golden skies with clouds rolling over the edge',
      'Camped near caves with candle lights and echoing team stories',
      'Explored Kedareshwar Cave barefoot in freezing water — a spiritual moment for many',
      'Night sky full of stars and chill breeze made for a magical sleep',
      'Woke up early to catch the sun rising from the Sahyadris — a view we’ll never forget'
    ],
    rating: 4.9,
    gallery: [
      'assets/harishchandragad/image_1.jpg',
      'assets/torna/image_2.jpg',
      
    ]
  },
  {
    title: 'Korigad Trek',
    name: 'Korigad',
    image: 'assets/korigad.jpg',
    trekkers: 75,
    description: 'A perfect monsoon trek for beginners, yet full of charm and joy.',
    location: 'Near Lonavala, Maharashtra',
    history: '',
    experiences: [
      'Simple trail with lots of greenery and light drizzles',
      'Stood on the fort walls with cool winds and valley views',
      'Explored the ancient temples and sat around the sacred pond for team talks',
      'Clicked fun group shots with mist swirling all around us',
      'Perfect trek for first-timers — everyone finished with smiles and confidence'
    ],
    rating: 4.5,
    gallery: [
      'assets/korigad/image_1.jpg',
      'assets/korigad/image_2.jpg',
       'assets/korigad/image_3.jpg',
      'assets/korigad/image_4.jpg'
    ]
  },
  {
    title: 'Rajmachi Trek',
    name: 'Rajmachi',
    image: 'assets/rajmachi.jpeg',
    trekkers: 98,
    description: 'Rajmachi was our firefly dream — glowing forests, twin forts, and unforgettable moments.',
    location: 'Between Lonavala and Karjat',
    history: '',
    experiences: [
      'Spotted thousands of fireflies lighting up the trees before reaching base',
      'Climbed both Shrivardhan and Manaranjan forts with panoramic views',
      'Midway waterfall turned into an impromptu shower break',
      'Shared poha and tea at a villager’s hut — simple joys of rural Maharashtra',
      'Camped at Udhewadi with local stories, lantern light, and group bonding'
    ],
    rating: 4.6,
    gallery: [
      'assets/ramachi/image_1.jpg',
      'assets/ramachi/image_2.jpg',
      'assets/ramachi/image_4.jpg'
    ]
  }
];
upcomingTreks: any[] = [
  {
    title: 'Adventure Trek to Harishchandragad',
    name: 'Harishchandragad',
    image: 'assets/harishchandrag.jpeg',
    date: '2025-07-06',
    shortDescription: 'A rugged trek featuring Konkan Kada and ancient caves — perfect for thrill-seekers.',
    location: 'Ahmednagar District, Maharashtra',
    difficulty: 'Moderate',
    seatsLeft: 50,
    description: 'Harishchandragad is a scenic and historic fort trek with awe-inspiring views of the Konkan cliff.',
    history: 'The fort dates back to the 6th century, featuring ancient caves, temples, and the majestic Konkan Kada cliff.',
    rating: 4.7,
    experiences: ['Konkan Kada view', 'Cave camping', 'Temple exploration'],
    gallery: ['assets/upcoming_treks/Harishchandragad/image_1.jpeg', 'assets/upcoming_treks/Harishchandragad/image_2.webp', 'assets/upcoming_treks/Harishchandragad/image_3.jpeg','assets/upcoming_treks/Harishchandragad/image_4.webp']
  },
  {
    title: 'Mystic Walk through Andharban Forest',
    name: 'Andharban Forest',
    image: 'assets/upcoming_treks/Andharban_trek/image_1.jpg',
    date: '2025-07-13',
    shortDescription: 'A lush forest trail with mist, streams, and valley views — a monsoon favorite.',
    location: 'Tamhini Ghat, Maharashtra',
    difficulty: 'Easy-Moderate',
    seatsLeft: 50,
    description: 'Andharban offers a magical experience walking through a dense forest shrouded in mist and filled with monsoon streams.',
    history: 'This forest trail lies in the Western Ghats and was historically used by local tribes for passage.',
    rating: 4.5,
    experiences: ['Jungle canopy walk', 'Water crossings', 'Valley views'],
    gallery: ['assets/upcoming_treks/Andharban_trek/image_1.jpg', 'assets/upcoming_treks/Andharban_trek/image_2.webp','assets/upcoming_treks/Andharban_trek/image_4.jpg']
  },
  {
    title: 'Night Trek to Visapur Fort',
    name: 'Visapur Fort',
    image:'assets/upcoming_treks/Visapur_trek/image_1.jpg',
    date: '2025-07-20',
    shortDescription: 'A thrilling night ascent with fort walls, caves, and epic sunrise views.',
    location: 'Near Malavli, Maharashtra',
    difficulty: 'Moderate',
    seatsLeft: 50,
    description: 'Visapur Fort trek is a popular route offering majestic views and thrilling climbs along waterfalls and stone steps.',
    history: 'Built during the Bahmani reign and later occupied by the Marathas, it served as a watchpoint for Lohagad.',
    rating: 4.6,
    experiences: ['Sunrise from summit', 'Mossy fort steps', 'Cloudy valleys'],
    gallery: ['assets/upcoming_treks/Visapur_trek/image_1.jpg', 'assets/upcoming_treks/Visapur_trek/image_2.webp','assets/upcoming_treks/Visapur_trek/image_4.webp', 'assets/upcoming_treks/Visapur_trek/image_5.jpg']
  },
  {
    title: 'Scenic Trek to Tikona Fort',
    name: 'Tikona Fort',
    image: 'assets/upcoming_treks/Tikona_trek/image_1.jpeg',
    date: '2025-07-27',
    shortDescription: 'A short but steep trek to a pyramid-shaped fort with panoramic views.',
    location: 'Pawna Lake Region, Maharashtra',
    difficulty: 'Easy',
    seatsLeft: 50,
    description: 'Tikona Fort is a compact, conical hill fort offering easy climbs, stunning lake views, and temple ruins.',
    history: 'The fort was part of the Maratha empire and features water tanks, gates, and ancient watchpoints.',
    rating: 4.3,
    experiences: ['View of Pawna Lake', 'Cliff-edge photography', 'Quick summit adventure'],
    gallery: ['assets/upcoming_treks/Tikona_trek/image_4.webp','assets/upcoming_treks/Tikona_trek/image_1.jpeg','assets/upcoming_treks/Tikona_trek/image_2.jpeg','assets/upcoming_treks/Tikona_trek/image_3.jpeg']
  },
  {
    title: 'Weekend Escape to Rajmachi Fort',
    name: 'Rajmachi Fort',
    image: 'assets/rajmachi.jpeg',
    date: '2025-08-03',
    shortDescription: 'A serene monsoon escape surrounded by mist, greenery, and fort ruins.',
    location: 'Lonavala Region, Maharashtra',
    difficulty: 'Easy-Moderate',
    seatsLeft: 50,
    description: 'Rajmachi offers a peaceful yet adventurous trail through lush greenery to twin forts Shrivardhan and Manaranjan.',
    history: 'An ancient trade route fort, Rajmachi played a key role in Maratha and British periods.',
    rating: 4.4,
    experiences: ['Misty trail walk', 'Camping on plateau', 'Exploring twin forts'],
    gallery: ['assets/rajmachi.jpeg','assets/upcoming_treks/Rajmachi_trek/image_2.jpeg', 'assets/upcoming_treks/Rajmachi_trek/image_3.jpeg', 'assets/upcoming_treks/Rajmachi_trek/image_4.jpeg']
  }
];


testimonials = [
  {
    type: 'video',
    name: 'Silky Sharma',
    poster: 'assets/feedback/photo_silky.png',
    video: 'assets/feedback/silky.mp4',
    tag: 'Trekker',
    detail: 'Visited Rajgad & Harishchandragad'
  },
  
  {
    type: 'text',
    name: 'Meera Joshi',
    quote: 'Gadkot Vatsaru took us through the scenic trails of Torna. It was well-planned and extremely safe!',
    tag: 'Trekker',
    
  },
  {
    type: 'text',
    name: 'Aditya Kale',
    quote: 'The history explained at Rajgad gave me goosebumps. Hats off to the Vatsaru team for the stories and vibe!',
    tag: 'History Buff',
   
  },
  {
    type: 'text',
    name: 'Sneha Patil',
    quote: 'Camping near Harishchandragad was the most peaceful night I’ve ever had. Thanks Vatsaru!',
    tag: 'Nature Lover',
   
  },
  {
    type: 'text',
    name: 'Karan Bhise',
    quote: 'This team made trekking beginner-friendly. Loved the group energy and guides!',
    tag: 'First Time Trekker',
    
  },
  {
    type: 'text',
    name: 'Neha Kulkarni',
    quote: 'Highly recommended for college groups! We bonded like never before in the wild.',
    tag: 'Student',
    
  },
  {
    type: 'text',
    name: 'Rohan Deshpande',
    quote: 'Well-organized, punctual, and adventurous. Gadkot Vatsaru is now my go-to trekking group.',
    tag: 'Repeat Trekker',
    
  },
  {
    type: 'text',
    name: 'Pooja Shinde',
    quote: 'Forts feel alive when the Vatsaru team tells their stories. It’s more than just a trek!',
    tag: 'Explorer',
   
  }
];




selectedTrek: any = null;
  selectedUpcomingTrek: any = null;

  

  carouselInterval: any;
  upcomingCarouselInterval: any;
  private scrollTimeout: any;
  isScrolling = false;

  @ViewChildren('card', { read: ElementRef }) cards!: QueryList<ElementRef>;
  @ViewChildren('aboutImage', { read: ElementRef }) aboutImage!: QueryList<ElementRef>;
  @ViewChildren('aboutText', { read: ElementRef }) aboutText!: QueryList<ElementRef>;
  @ViewChildren('carouselCard', { read: ElementRef }) carouselCards!: QueryList<ElementRef>;
  @ViewChild('carouselTrack') carouselTrack!: ElementRef;
  @ViewChild('trekSection') trekSection!: ElementRef;

  constructor(
    private renderer: Renderer2,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      trek: [''],
      message: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    setInterval(() => {
      this.currentHeroSlide = (this.currentHeroSlide + 1) % this.heroImages.length;
    }, 2000);

    this.trekOptions = this.treks.map(trek => trek.name);
    this.startTrekCarousel();
    this.startUpcomingTrekCarousel();

     this.contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    subject: ['', Validators.required],
    trek: [''],
    message: ['', Validators.required]
  });
  
  }

  ngAfterViewInit(): void {
    const cardObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.renderer.addClass(entry.target, 'in-view');
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    this.cards.forEach(card => cardObserver.observe(card.nativeElement));

    const aboutObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.renderer.addClass(entry.target, 'in-view');
          aboutObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    
    this.aboutImage.forEach(el => aboutObserver.observe(el.nativeElement));
    this.aboutText.forEach(el => aboutObserver.observe(el.nativeElement));

  
}

  @HostListener('window:scroll', [])
  onScroll(): void {
    const scrollY = window.scrollY;
    let bg1 = '#e8fdf3';
    let bg2 = '#ccf5e1';

    if (scrollY > 400 && scrollY <= 900) {
      bg1 = '#d4f4e7';
      bg2 = '#b2ebd6';
    } else if (scrollY > 900) {
      bg1 = '#c0e8d8';
      bg2 = '#a3dbc2';
    }

    const blendedBackground = `linear-gradient(135deg, ${bg1}, ${bg2}),
      repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 2px, transparent 2px, transparent 4px)`;

    this.renderer.setStyle(document.body, 'background', blendedBackground);
    this.renderer.setStyle(document.body, 'background-blend-mode', 'overlay');
    this.renderer.setStyle(document.body, 'transition', 'background 0.6s ease-in-out');

    this.isScrolling = true;
    clearTimeout(this.scrollTimeout);
    this.scrollTimeout = setTimeout(() => {
      this.isScrolling = false;
    }, 150);
  }

  startTrekCarousel(): void {
    if (this.carouselInterval) clearInterval(this.carouselInterval);
    this.carouselInterval = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.treks.length;
    }, 6000);
  }

  getRelativeIndex(i: number): number {
    const total = this.treks.length;
    const diff = i - this.currentIndex;
    if (diff > total / 2) return diff - total;
    if (diff < -total / 2) return diff + total;
    return diff;
  }

  goToTrek(index: number): void {
    this.currentIndex = index;
    clearInterval(this.carouselInterval);
    this.startTrekCarousel();
  }

  prevTrek(): void {
    this.currentIndex = (this.currentIndex - 1 + this.treks.length) % this.treks.length;
  }

  nextTrek(): void {
    this.currentIndex = (this.currentIndex + 1) % this.treks.length;
  }

  openModal(trek: any): void {
    this.selectedTrek = trek;
    document.body.classList.add('modal-open');
    clearInterval(this.carouselInterval);
  }

  closeModal(): void {
    this.selectedTrek = null;
    document.body.classList.remove('modal-open');
    this.startTrekCarousel();
  }

  startUpcomingTrekCarousel(): void {
    if (this.upcomingCarouselInterval) clearInterval(this.upcomingCarouselInterval);
    this.upcomingCarouselInterval = setInterval(() => {
      this.currentUpcomingIndex = (this.currentUpcomingIndex + 1) % this.upcomingTreks.length;
    }, 6000);
  }

  getUpcomingRelativeIndex(i: number): number {
    const total = this.upcomingTreks.length;
    const diff = i - this.currentUpcomingIndex;
    if (diff > total / 2) return diff - total;
    if (diff < -total / 2) return diff + total;
    return diff;
  }

  goToUpcomingTrek(index: number): void {
    this.currentUpcomingIndex = index;
    clearInterval(this.upcomingCarouselInterval);
    this.startUpcomingTrekCarousel();
  }

  prevUpcomingTrek(): void {
    this.currentUpcomingIndex = (this.currentUpcomingIndex - 1 + this.upcomingTreks.length) % this.upcomingTreks.length;
  }

  nextUpcomingTrek(): void {
    this.currentUpcomingIndex = (this.currentUpcomingIndex + 1) % this.upcomingTreks.length;
  }

  openUpcomingModal(trek: any): void {
    this.selectedUpcomingTrek = trek;
    document.body.classList.add('modal-open');
    clearInterval(this.upcomingCarouselInterval);
  }

  closeUpcomingModal(): void {
    this.selectedUpcomingTrek = null;
    document.body.classList.remove('modal-open');
    this.startUpcomingTrekCarousel();
  }

  nextImage(): void {
    if (this.selectedTrek && this.selectedTrek.gallery.length > 0) {
      this.currentImageIndex = (this.currentImageIndex + 1) % this.selectedTrek.gallery.length;
    }
  }

  prevImage(): void {
    if (this.selectedTrek && this.selectedTrek.gallery.length > 0) {
      this.currentImageIndex =
        (this.currentImageIndex - 1 + this.selectedTrek.gallery.length) % this.selectedTrek.gallery.length;
    }
  }

  nextUpcomingImage(): void {
    if (this.selectedUpcomingTrek && this.selectedUpcomingTrek.gallery.length > 0) {
      this.currentUpcomingImageIndex =
        (this.currentUpcomingImageIndex + 1) % this.selectedUpcomingTrek.gallery.length;
    }
  }

  prevUpcomingImage(): void {
    if (this.selectedUpcomingTrek && this.selectedUpcomingTrek.gallery.length > 0) {
      this.currentUpcomingImageIndex =
        (this.currentUpcomingImageIndex - 1 + this.selectedUpcomingTrek.gallery.length) % this.selectedUpcomingTrek.gallery.length;
    }
  }

onSubmit(): void {
  if (this.contactForm.invalid) {
    this.contactForm.markAllAsTouched();
    return;
  }

  // Simulate successful submission
  console.log('✅ Form Submitted:', this.contactForm.value);
  this.formSubmitted = true;

  // Reset form after short delay (optional UX)
  setTimeout(() => {
    this.contactForm.reset();
  }, 500);
}



  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollToTrek(): void {
    if (this.trekSection) {
      this.trekSection.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  viewMore(): void {
    this.router.navigate(['/trek']);
  }
  
  scrollLeft() {
  const slider = document.getElementById('testimonialSlider');
  if (slider) {
    slider.scrollLeft -= 300;
  }
}

scrollRight() {
  const slider = document.getElementById('testimonialSlider');
  if (slider) {
    slider.scrollLeft += 300;
  }
}



}
