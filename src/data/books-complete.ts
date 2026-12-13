// Complete reading history for Tyler Dial
// Source: https://docs.google.com/document/d/1BE3JkBWdeirIxOEwv7fTeFcfIZ7mJk7vGK7Ktb8fLsI

export interface Book {
  title: string;
  author: string;
  rating: number | null;
  year: number;
  genre: 'fiction' | 'nonfiction' | 'academic';
  category?: string;
  coverUrl?: string;
  incomplete?: boolean;
  rereading?: boolean;
}

// Academic & Professional (Currently Reading)
export const academicBooks: Book[] = [
  { title: "Bayesian Statistics & Marketing", author: "Peter Rossi", rating: null, year: 2025, genre: 'academic', category: 'textbook' },
  { title: "Deep Learning with Python", author: "François Chollet", rating: null, year: 2025, genre: 'academic', category: 'textbook' },
  { title: "Reinforcement Learning: An Introduction", author: "R. Sutton", rating: null, year: 2025, genre: 'academic', category: 'textbook' },
  { title: "Causal Inference and Machine Learning", author: "Yigit Aydede", rating: null, year: 2025, genre: 'academic', category: 'textbook' }
];

// 2026 Books
export const books2026: Book[] = [
  { title: "On Earth We're Briefly Gorgeous", author: "Ocean Vuong", rating: 4.3, year: 2026, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/10030425-L.jpg" },
  { title: "Stoner", author: "John Williams", rating: 4.4, year: 2026, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/8310729-L.jpg" },
  { title: "The Keep", author: "Jennifer Egan", rating: 3.9, year: 2026, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/1502385-L.jpg" },
  { title: "Evenings and Weekends", author: "Oisín McKenna", rating: 4.8, year: 2026, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/14651259-L.jpg" },
  { title: "Gang Leader for a Day", author: "Sudhir Venkatesh", rating: 4.2, year: 2026, genre: 'nonfiction', category: 'sociology', coverUrl: "https://covers.openlibrary.org/b/id/2960870-L.jpg" },
  { title: "Freedom", author: "Jonathan Franzen", rating: 4.6, year: 2026, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/isbn/9780374158460-L.jpg" },
  { title: "Rejection", author: "Tony Tulathimutte", rating: 3.1, year: 2026, genre: 'fiction', category: 'short-stories', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/14845882-L.jpg" },
  { title: "One Day, Everyone Will Have Always Been Against This", author: "Omar El Akkad", rating: 4.5, year: 2026, genre: 'nonfiction', category: 'politics', coverUrl: "https://covers.openlibrary.org/b/id/14833469-L.jpg" },
  { title: "Hope for Cynics", author: "Jamil Zaki", rating: 2.5, year: 2026, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/14751614-L.jpg" },
  { title: "James", author: "Percival Everett", rating: 3.4, year: 2026, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/15094964-L.jpg" },
  { title: "Blood Meridian", author: "Cormac McCarthy", rating: 3.5, year: 2026, genre: 'fiction', category: 'classic', rereading: true, coverUrl: "https://covers.openlibrary.org/b/id/419991-L.jpg" },
  { title: "Neuromancer", author: "William Gibson", rating: 4.5, year: 2026, genre: 'fiction', category: 'science-fiction', coverUrl: "https://covers.openlibrary.org/b/id/283860-L.jpg" },
  { title: "Born to Run", author: "Bruce Springsteen", rating: 4.6, year: 2026, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/962287-L.jpg" },
  { title: "The Genius Myth", author: "Helen Lewis", rating: 4.4, year: 2026, genre: 'nonfiction', category: 'culture' },
  { title: "Train Dreams", author: "Denis Johnson", rating: 4.1, year: 2026, genre: 'fiction', category: 'novella', coverUrl: "https://covers.openlibrary.org/b/id/7079698-L.jpg" },
  { title: "Casino Royale", author: "Ian Fleming", rating: 4.3, year: 2026, genre: 'fiction', category: 'spy-fiction', coverUrl: "https://covers.openlibrary.org/b/id/5540820-L.jpg" },
  { title: "Why Machines Learn", author: "Anil Ananthaswamy", rating: 4.4, year: 2026, genre: 'nonfiction', category: 'technology', coverUrl: "https://covers.openlibrary.org/b/id/15139089-L.jpg" }
];

// 2025 Books (UPDATED RATINGS)
export const books2025: Book[] = [
  { title: "Science Fictions", author: "Stuart Richie", rating: 4.5, year: 2025, genre: 'nonfiction', category: 'science', coverUrl: "https://covers.openlibrary.org/b/id/10300324-L.jpg" },
  { title: "Mating in Captivity", author: "Esther Perel", rating: 4.2, year: 2025, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/46486-L.jpg" },
  { title: "The Big Con", author: "Mariana Mazzucato", rating: 4.0, year: 2025, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/13302713-L.jpg" },
  { title: "Ages of American Capitalism (Pt. 4)", author: "Jonathan Levy", rating: 4.5, year: 2025, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/11172236-L.jpg" },
  { title: "The Miraculous Journey of Edward Tulane", author: "Kate DiCamillo", rating: 4.1, year: 2025, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/12290986-L.jpg" },
  { title: "Persuasion", author: "Jane Austen", rating: 4.4, year: 2025, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/12824691-L.jpg" },
  { title: "Co-Intelligence", author: "Ethan Mollick", rating: 3.7, year: 2025, genre: 'nonfiction', category: 'technology', coverUrl: "https://covers.openlibrary.org/b/id/15226155-L.jpg" },
  { title: "On the Edge (Part 2)", author: "Nate Silver", rating: 4.3, year: 2025, genre: 'nonfiction', category: 'probability', coverUrl: "https://covers.openlibrary.org/b/id/14658251-L.jpg" },
  { title: "Easy Money", author: "Ben McKenzie", rating: 4.1, year: 2025, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/13819899-L.jpg" },
  { title: "Nexus", author: "Yuval Noah Harari", rating: 4.8, year: 2025, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/14812834-L.jpg" },
  { title: "Cost of Living", author: "Emily Maloney", rating: 4.3, year: 2025, genre: 'nonfiction', category: 'memoir' },
  { title: "Boys and Men", author: "Richard Reeves", rating: 4.0, year: 2025, genre: 'nonfiction', category: 'sociology', coverUrl: "https://covers.openlibrary.org/b/id/14107211-L.jpg" },
  { title: "Crying in H-Mart", author: "Michelle Zauner", rating: 3.6, year: 2025, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/10462708-L.jpg" },
  { title: "The Trial", author: "Franz Kafka", rating: 4.1, year: 2025, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/14910748-L.jpg" },
  { title: "I Don't Want to Talk About It", author: "Terrence Real", rating: 4.6, year: 2025, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/426215-L.jpg" },
  { title: "The Message", author: "Ta-Nehisi Coates", rating: 3.9, year: 2025, genre: 'nonfiction', category: 'essay', coverUrl: "https://covers.openlibrary.org/b/id/14750902-L.jpg" },
  { title: "The Myth of Normal", author: "Gabor Maté", rating: 3.7, year: 2025, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/15566181-L.jpg" },
  { title: "Abundance", author: "Ezra Klein & Derek Thompson", rating: 4.3, year: 2025, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/15123873-L.jpg" },
  { title: "A Brief History of Artificial Intelligence", author: "Michael Wooldridge", rating: 3.5, year: 2025, genre: 'nonfiction', category: 'technology', coverUrl: "https://covers.openlibrary.org/b/id/11329452-L.jpg" },
  { title: "Superbloom", author: "Nicholas Carr", rating: 4.3, year: 2025, genre: 'nonfiction', category: 'culture', coverUrl: "https://covers.openlibrary.org/b/id/14833191-L.jpg" },
  { title: "Good Material", author: "Dolly Alderton", rating: 4.0, year: 2025, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/14824684-L.jpg" },
  { title: "The Madness of Crowds", author: "Douglas Murray", rating: 1.6, year: 2025, genre: 'nonfiction', category: 'politics', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/9587938-L.jpg" },
  { title: "Flesh", author: "David Szalay", rating: 4.3, year: 2025, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/15110590-L.jpg" },
  { title: "The Erotic Mind", author: "Jack Morin", rating: 3.8, year: 2025, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/42749-L.jpg" },
  { title: "Stay True", author: "Hua Hsu", rating: 4.0, year: 2025, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/13195234-L.jpg" },
  { title: "Atonement", author: "Ian McEwan", rating: 4.2, year: 2025, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/8381043-L.jpg" },
  { title: "Super Communicators", author: "Charles Duhigg", rating: 3.2, year: 2025, genre: 'nonfiction', category: 'business' },
  { title: "My Brilliant Friend", author: "Elena Ferrante", rating: 4.5, year: 2025, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/13772133-L.jpg" },
  { title: "How Can I Get Through To You", author: "Terrence Real", rating: 4.7, year: 2025, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/428659-L.jpg" },
  { title: "Maybe You Should Talk to Someone", author: "Lori Gottlieb", rating: 3.5, year: 2025, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/8596019-L.jpg" },
  { title: "A Visit From the Goon Squad", author: "Jennifer Egan", rating: 4.8, year: 2025, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/6452334-L.jpg" },
  { title: "Revenge of the Tipping Point", author: "Malcolm Gladwell", rating: 4.4, year: 2025, genre: 'nonfiction', category: 'sociology', coverUrl: "https://covers.openlibrary.org/b/id/14829976-L.jpg" },
  { title: "A New Earth", author: "Eckhart Tolle", rating: 2.6, year: 2025, genre: 'nonfiction', category: 'spirituality', coverUrl: "https://covers.openlibrary.org/b/id/10858608-L.jpg" },
  { title: "To the Success of Our Hopeless Cause", author: "Benjamin Nathans", rating: 4.1, year: 2025, genre: 'nonfiction', category: 'history', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/15136623-L.jpg" },
  { title: "A Year of Magical Thinking", author: "Joan Didion", rating: 4.3, year: 2025, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/13693-L.jpg" },
  { title: "Say Nothing", author: "Patrick Radden Keefe", rating: 4.6, year: 2025, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/9242450-L.jpg" },
  { title: "Deep Medicine", author: "Eric Topol", rating: 3.7, year: 2025, genre: 'nonfiction', category: 'medicine', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/9167490-L.jpg" },
  { title: "Heavy", author: "Kiese Laymon", rating: 4.4, year: 2025, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/12366762-L.jpg" },
  { title: "The Adventures of Huckleberry Finn", author: "Mark Twain", rating: 4.0, year: 2025, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/15596406-L.jpg" },
  { title: "The Urge", author: "Carl Erik Fisher", rating: 4.3, year: 2025, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/11447495-L.jpg" },
  { title: "The Candy House", author: "Jennifer Egan", rating: 4.5, year: 2025, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/12718922-L.jpg" },
  { title: "Slouching Towards Bethlehem", author: "Joan Didion", rating: 3.7, year: 2025, genre: 'nonfiction', category: 'essay', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/419596-L.jpg" },
  { title: "Parable of the Sower", author: "Octavia Butler", rating: 4.5, year: 2025, genre: 'fiction', category: 'science-fiction', coverUrl: "https://covers.openlibrary.org/b/id/10466266-L.jpg" },
  { title: "The Bell Jar", author: "Sylvia Plath", rating: 2.1, year: 2025, genre: 'fiction', category: 'classic', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/8477115-L.jpg" },
  { title: "American Prometheus", author: "Kai Bird & Martin Sherwin", rating: 4.7, year: 2025, genre: 'nonfiction', category: 'biography', coverUrl: "https://covers.openlibrary.org/b/id/6460516-L.jpg" },
  { title: "Hamlet", author: "William Shakespeare", rating: 4.6, year: 2025, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/8281954-L.jpg" }
];

// 2024 Books (UPDATED: King: A Life is now 5.0, 21 Lessons is now 4.5)
export const books2024: Book[] = [
  { title: "Dune", author: "Frank Herbert", rating: 4.4, year: 2024, genre: 'fiction', category: 'science-fiction', coverUrl: "https://covers.openlibrary.org/b/id/11481354-L.jpg" },
  { title: "Dune Messiah", author: "Frank Herbert", rating: 4.1, year: 2024, genre: 'fiction', category: 'science-fiction', coverUrl: "https://covers.openlibrary.org/b/id/980253-L.jpg" },
  { title: "Enlightenment Now", author: "Stephen Pinker", rating: 4.0, year: 2024, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/8147013-L.jpg" },
  { title: "The Cat's Cradle", author: "Kurt Vonnegut", rating: 3.0, year: 2024, genre: 'fiction', category: 'novel', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/12709654-L.jpg" },
  { title: "Emotional", author: "Leonard Mlodinow", rating: 3.4, year: 2024, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/12541672-L.jpg" },
  { title: "Between the World and Me", author: "Ta-Nehisi Coates", rating: 4.7, year: 2024, genre: 'nonfiction', category: 'essay', coverUrl: "https://covers.openlibrary.org/b/id/11328078-L.jpg" },
  { title: "What Happened to You?", author: "Bruce Perry & Oprah Winfrey", rating: 4.3, year: 2024, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/10880114-L.jpg" },
  { title: "Waking Up", author: "Sam Harris", rating: 4.0, year: 2024, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/7311247-L.jpg" },
  { title: "Know My Name", author: "Chanel Miller", rating: 4.7, year: 2024, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/9264396-L.jpg" },
  { title: "Pride and Prejudice", author: "Jane Austen", rating: 2.8, year: 2024, genre: 'fiction', category: 'classic', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/14348537-L.jpg" },
  { title: "Animal Farm", author: "George Orwell", rating: 4.2, year: 2024, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/11261770-L.jpg" },
  { title: "The Charisma Myth", author: "Olivia Cabane", rating: 4.0, year: 2024, genre: 'nonfiction', category: 'business', coverUrl: "https://covers.openlibrary.org/b/id/13882953-L.jpg" },
  { title: "The Righteous Mind", author: "Jonathan Haidt", rating: 4.7, year: 2024, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/7256782-L.jpg" },
  { title: "King: A Life", author: "Jonathan Eig", rating: 5.0, year: 2024, genre: 'nonfiction', category: 'biography', coverUrl: "https://covers.openlibrary.org/b/id/13460752-L.jpg" },
  { title: "Material World", author: "Ed Conway", rating: 4.1, year: 2024, genre: 'nonfiction', category: 'economics', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/14591884-L.jpg" },
  { title: "Ages of American Capitalism", author: "Jonathan Levy", rating: 4.5, year: 2024, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/11172236-L.jpg" },
  { title: "Of Mice and Men", author: "John Steinbeck", rating: 3.1, year: 2024, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/14319003-L.jpg" },
  { title: "Malcolm X: By Any Means Necessary", author: "Walter Dean Myers", rating: 3.6, year: 2024, genre: 'nonfiction', category: 'biography', coverUrl: "https://covers.openlibrary.org/b/id/385953-L.jpg" },
  { title: "Lord of the Flies", author: "William Golding", rating: 3.9, year: 2024, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/8684447-L.jpg" },
  { title: "The Anthropocene Reviewed", author: "John Green", rating: 4.6, year: 2024, genre: 'nonfiction', category: 'essay', coverUrl: "https://covers.openlibrary.org/b/id/11426520-L.jpg" },
  { title: "The Sociological Imagination", author: "C. Wright Mills", rating: 3.8, year: 2024, genre: 'nonfiction', category: 'sociology' },
  { title: "All About Love", author: "Bell Hooks", rating: 4.2, year: 2024, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/42317-L.jpg" },
  { title: "Quit", author: "Annie Duke", rating: 3.9, year: 2024, genre: 'nonfiction', category: 'business', coverUrl: "https://covers.openlibrary.org/b/id/12537626-L.jpg" },
  { title: "Winners Take All", author: "Anand Giridharadas", rating: 3.5, year: 2024, genre: 'nonfiction', category: 'politics', coverUrl: "https://covers.openlibrary.org/b/id/9260072-L.jpg" },
  { title: "Teaching To Transgress", author: "Bell Hooks", rating: 4.1, year: 2024, genre: 'nonfiction', category: 'education', coverUrl: "https://covers.openlibrary.org/b/id/3881117-L.jpg" },
  { title: "The Outsiders", author: "S.E. Hinton", rating: 3.9, year: 2024, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/7263662-L.jpg" },
  { title: "Homage to Catalonia", author: "George Orwell", rating: 4.6, year: 2024, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/7282177-L.jpg" },
  { title: "Digital Minimalism", author: "Cal Newport", rating: 4.2, year: 2024, genre: 'nonfiction', category: 'productivity', coverUrl: "https://covers.openlibrary.org/b/id/8507540-L.jpg" },
  { title: "So Good They Can't Ignore You", author: "Cal Newport", rating: 4.5, year: 2024, genre: 'nonfiction', category: 'career', coverUrl: "https://covers.openlibrary.org/b/id/9215292-L.jpg" },
  { title: "Manufacturing Consent", author: "Noam Chomsky", rating: 4.6, year: 2024, genre: 'nonfiction', category: 'politics', coverUrl: "https://covers.openlibrary.org/b/id/7900362-L.jpg" },
  { title: "Trick Mirror", author: "Jia Tolentino", rating: 4.7, year: 2024, genre: 'nonfiction', category: 'essay', coverUrl: "https://covers.openlibrary.org/b/id/8755868-L.jpg" },
  { title: "The Coddling of the American Mind", author: "Jonathan Haidt & Greg Lukianoff", rating: 4.5, year: 2024, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/10138103-L.jpg" },
  { title: "Aristotle's Way", author: "Edith Hall", rating: 3.2, year: 2024, genre: 'nonfiction', category: 'philosophy', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/11555446-L.jpg" },
  { title: "A Fever In The Heartland", author: "Timothy Egan", rating: 4.3, year: 2024, genre: 'nonfiction', category: 'history' },
  { title: "Determined", author: "Robert Sapolsky", rating: 4.7, year: 2024, genre: 'nonfiction', category: 'science', coverUrl: "https://covers.openlibrary.org/b/id/14049171-L.jpg" },
  { title: "Turtles All the Way Down", author: "John Green", rating: 3.2, year: 2024, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/8283871-L.jpg" },
  { title: "Normal People", author: "Sally Rooney", rating: 4.0, year: 2024, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/8794265-L.jpg" },
  { title: "American Kingpin", author: "Nick Bilton", rating: 4.2, year: 2024, genre: 'nonfiction', category: 'journalism', coverUrl: "https://covers.openlibrary.org/b/id/8353939-L.jpg" },
  { title: "The Dawn of Everything", author: "David Graeber & David Wengrow", rating: 4.5, year: 2024, genre: 'nonfiction', category: 'history', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/11359192-L.jpg" },
  { title: "The Sun Also Rises", author: "Ernest Hemingway", rating: 2.6, year: 2024, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/78741-L.jpg" },
  { title: "Looking For Alaska", author: "John Green", rating: 3.9, year: 2024, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/12614602-L.jpg" },
  { title: "Just Mercy", author: "Bryan Stevenson", rating: 4.0, year: 2024, genre: 'nonfiction', category: 'memoir', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/12001726-L.jpg" },
  { title: "The Tyranny of Merit", author: "Michael J Sandel", rating: 3.7, year: 2024, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/10431529-L.jpg" },
  { title: "Deep Work", author: "Cal Newport", rating: 3.9, year: 2024, genre: 'nonfiction', category: 'productivity', coverUrl: "https://covers.openlibrary.org/b/id/7988607-L.jpg" },
  { title: "How to Change Your Mind", author: "Michael Pollan", rating: 4.3, year: 2024, genre: 'nonfiction', category: 'psychology', rereading: true, coverUrl: "https://covers.openlibrary.org/b/id/8805168-L.jpg" },
  { title: "Metamorphosis", author: "Franz Kafka", rating: 4.5, year: 2024, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/12195215-L.jpg" },
  { title: "Remember", author: "Lisa Genova", rating: 4.1, year: 2024, genre: 'nonfiction', category: 'science', coverUrl: "https://covers.openlibrary.org/b/id/10529135-L.jpg" },
  { title: "The Immortality Key", author: "Brian C. Muraresku", rating: 4.4, year: 2024, genre: 'nonfiction', category: 'history', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/10866305-L.jpg" },
  { title: "Four Thousand Weeks", author: "Oliver Burkeman", rating: 4.8, year: 2024, genre: 'nonfiction', category: 'philosophy', rereading: true, coverUrl: "https://covers.openlibrary.org/b/id/11990973-L.jpg" },
  { title: "Drive", author: "Daniel Pink", rating: 3.6, year: 2024, genre: 'nonfiction', category: 'business', coverUrl: "https://covers.openlibrary.org/b/id/6404786-L.jpg" },
  { title: "The Book of Forgiving", author: "Desmond Tutu", rating: 4.2, year: 2024, genre: 'nonfiction', category: 'spirituality', coverUrl: "https://covers.openlibrary.org/b/id/12179687-L.jpg" },
  { title: "The Stranger", author: "Albert Camus", rating: 3.7, year: 2024, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/15322147-L.jpg" },
  { title: "Team of Rivals", author: "Doris Kearns Goodwin", rating: 4.5, year: 2024, genre: 'nonfiction', category: 'biography', coverUrl: "https://covers.openlibrary.org/b/id/9286949-L.jpg" },
  { title: "Freakonomics", author: "Steven Levitt", rating: 3.8, year: 2024, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/11172914-L.jpg" },
  { title: "The Hundred Years' War on Palestine", author: "Rashid I Khalidi", rating: 4.4, year: 2024, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/9334801-L.jpg" },
  { title: "The Twilight of Democracy", author: "Anne Applebaum", rating: 4.3, year: 2024, genre: 'nonfiction', category: 'politics', coverUrl: "https://covers.openlibrary.org/b/id/10211571-L.jpg" },
  { title: "Fear is Just a Word", author: "Azam Ahmed", rating: 4.5, year: 2024, genre: 'nonfiction', category: 'journalism', coverUrl: "https://covers.openlibrary.org/b/id/14727613-L.jpg" },
  { title: "Career & Family", author: "Claudia Goldin", rating: 3.7, year: 2024, genre: 'nonfiction', category: 'economics', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/14533491-L.jpg" },
  { title: "Fooled by Randomness", author: "Nassim Nicholas Taleb", rating: 4.6, year: 2024, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/855791-L.jpg" },
  { title: "Think Like a Freak", author: "Steven Levitt", rating: 3.0, year: 2024, genre: 'nonfiction', category: 'economics', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/10309170-L.jpg" },
  { title: "The Kite Runner", author: "Khaled Hosseini", rating: 4.7, year: 2024, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/14846827-L.jpg" },
  { title: "Caste", author: "Isabel Wilkerson", rating: 4.5, year: 2024, genre: 'nonfiction', category: 'sociology', coverUrl: "https://covers.openlibrary.org/b/id/10201429-L.jpg" },
  { title: "Liliana's Invincible Summer", author: "Cristina Rivera Garza", rating: 4.2, year: 2024, genre: 'nonfiction', category: 'memoir', incomplete: true },
  { title: "The Expectation Effect", author: "David Robson", rating: 3.4, year: 2024, genre: 'nonfiction', category: 'psychology', incomplete: true },
  { title: "Leaving the Saints", author: "Martha Beck", rating: 3.8, year: 2024, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/1785892-L.jpg" },
  { title: "On the Edge", author: "Nate Silver", rating: 4.2, year: 2024, genre: 'nonfiction', category: 'probability', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/14658251-L.jpg" },
  { title: "Promised Land", author: "Barack Obama", rating: 4.5, year: 2024, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/10449357-L.jpg" },
  { title: "Inferential Statistics as Descriptive Statistics", author: "Valentin Amrhein", rating: 3.7, year: 2024, genre: 'academic', category: 'paper' },
  { title: "The Storm Before the Storm", author: "Mike Duncan", rating: 4.0, year: 2024, genre: 'nonfiction', category: 'history', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/10092515-L.jpg" },
  { title: "21 Lessons for the 21st Century", author: "Yuval Noah Harari", rating: 4.5, year: 2024, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/10108277-L.jpg" },
  { title: "For Small Creatures Such as We", author: "Sasha Sagan", rating: 4.4, year: 2024, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/11219308-L.jpg" },
  { title: "Everyone Who Was Gone is Here", author: "Jonathan Blitzer", rating: 4.7, year: 2024, genre: 'nonfiction', category: 'journalism', coverUrl: "https://covers.openlibrary.org/b/id/14621248-L.jpg" },
  { title: "Media Control", author: "Noam Chomsky", rating: 3.8, year: 2024, genre: 'nonfiction', category: 'politics', coverUrl: "https://covers.openlibrary.org/b/id/936145-L.jpg" },
  { title: "The Myth of Sisyphus", author: "Albert Camus", rating: 4.1, year: 2024, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/12726570-L.jpg" },
  { title: "Divergent Mind", author: "Jenara Nerenberg", rating: 3.5, year: 2024, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/9324127-L.jpg" },
  { title: "Effortless", author: "Greg McKeown", rating: 3.4, year: 2024, genre: 'nonfiction', category: 'productivity', coverUrl: "https://covers.openlibrary.org/b/id/10699081-L.jpg" },
  { title: "The Power of Experiments", author: "Michael Luca", rating: 3.4, year: 2024, genre: 'nonfiction', category: 'business' },
  { title: "When to Rob a Bank", author: "Steven Levitt", rating: 3.2, year: 2024, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/8462173-L.jpg" },
  { title: "Competing on Analytics", author: "Thomas Davenport", rating: 4.0, year: 2024, genre: 'nonfiction', category: 'business', coverUrl: "https://covers.openlibrary.org/b/id/1817504-L.jpg" },
  { title: "Making Sense of the Alt Right", author: "George Hawley", rating: 4.1, year: 2024, genre: 'nonfiction', category: 'politics', coverUrl: "https://covers.openlibrary.org/b/id/14493790-L.jpg" },
  { title: "The Devil in the White City", author: "Erik Larson", rating: 4.3, year: 2024, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/541027-L.jpg" },
  { title: "We've got you covered", author: "Liran Einav & Amy Finkelstein", rating: 4.5, year: 2024, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/14169630-L.jpg" },
  { title: "The Color of Law", author: "Richard Rothstein", rating: 3.8, year: 2024, genre: 'nonfiction', category: 'history', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/8816502-L.jpg" },
  { title: "Sickening", author: "John Abramson", rating: 4.7, year: 2024, genre: 'nonfiction', category: 'medicine', coverUrl: "https://covers.openlibrary.org/b/id/14686112-L.jpg" },
  { title: "How to Do Nothing", author: "Jenny Odell", rating: 3.9, year: 2024, genre: 'nonfiction', category: 'culture', coverUrl: "https://covers.openlibrary.org/b/id/8750439-L.jpg" },
  { title: "Demon Copperhead", author: "Barbara Kingsolver", rating: 4.8, year: 2024, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/13141227-L.jpg" },
  { title: "Navigating the world of ADHD", author: "Gregory W. Mattingly", rating: 3.9, year: 2024, genre: 'nonfiction', category: 'psychology' },
  { title: "Someone Who Will Love You in All Your Damaged Glory", author: "Raphael Bob-Waksberg", rating: 4.6, year: 2024, genre: 'fiction', category: 'short-stories', coverUrl: "https://covers.openlibrary.org/b/id/10302618-L.jpg" },
  { title: "Primary Greatness", author: "Stephen Covey", rating: 3.6, year: 2024, genre: 'nonfiction', category: 'business', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/11136603-L.jpg" },
  { title: "Dopesick", author: "Beth Macy", rating: 4.2, year: 2024, genre: 'nonfiction', category: 'journalism', coverUrl: "https://covers.openlibrary.org/b/id/9249414-L.jpg" },
  { title: "The Bluest Eye", author: "Toni Morrison", rating: 4.6, year: 2024, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/15152696-L.jpg" },
  { title: "King Lear", author: "William Shakespeare", rating: 4.4, year: 2024, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/7420452-L.jpg" },
  { title: "Essentialism", author: "Greg McKeown", rating: 3.9, year: 2024, genre: 'nonfiction', category: 'productivity', coverUrl: "https://covers.openlibrary.org/b/id/7285986-L.jpg" },
  { title: "Meditations for Mortals", author: "Oliver Burkeman", rating: 4.3, year: 2024, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/15091836-L.jpg" },
  { title: "We Should All Be Feminists", author: "Chimamanda Ngozi Adichie", rating: 4.4, year: 2024, genre: 'nonfiction', category: 'essay', coverUrl: "https://covers.openlibrary.org/b/id/11324542-L.jpg" },
  { title: "The Mathematics of Love", author: "Hannah Fry", rating: 4.2, year: 2024, genre: 'nonfiction', category: 'mathematics', coverUrl: "https://covers.openlibrary.org/b/id/8969623-L.jpg" },
  { title: "The State of Affairs", author: "Esther Perel", rating: 4.7, year: 2024, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/8814360-L.jpg" },
  { title: "The Art of War", author: "Sun Tzu", rating: 4.0, year: 2024, genre: 'nonfiction', category: 'philosophy', rereading: true, coverUrl: "https://covers.openlibrary.org/b/id/4849549-L.jpg" },
  { title: "An Introduction to the Philosophy of History", author: "G.W.F. Hegel", rating: 2.4, year: 2024, genre: 'nonfiction', category: 'philosophy', incomplete: true, coverUrl: "https://covers.openlibrary.org/b/id/662173-L.jpg" },
  { title: "This is How You Lose the Time War", author: "Max Gladstone & Amal El-Mohtar", rating: 4.0, year: 2024, genre: 'fiction', category: 'science-fiction', coverUrl: "https://covers.openlibrary.org/b/id/8665647-L.jpg" }
];

// 2023, 2022, 2021 (keeping these the same)
export const books2023: Book[] = [
  { title: "Frankenstein", author: "Mary Shelley", rating: 4.7, year: 2023, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/12356249-L.jpg" },
  { title: "Power, People, and Profits", author: "Joseph Stiglitz", rating: 4.2, year: 2023, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/14282758-L.jpg" },
  { title: "Homo Deus", author: "Yuval Noah Harari", rating: 4.6, year: 2023, genre: 'nonfiction', category: 'history' },
  { title: "Alexander the Great", author: "Philip Freeman", rating: 4.4, year: 2023, genre: 'nonfiction', category: 'biography', coverUrl: "https://covers.openlibrary.org/b/id/8032437-L.jpg" },
  { title: "Examined Lives", author: "James Miller", rating: 3.4, year: 2023, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/7335542-L.jpg" },
  { title: "Four Thousand Weeks", author: "Oliver Burkeman", rating: 4.8, year: 2023, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/11990973-L.jpg" },
  { title: "Finding Me", author: "Viola Davis", rating: 4.8, year: 2023, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/12881450-L.jpg" },
  { title: "Cultish", author: "Amanda Montell", rating: 4.8, year: 2023, genre: 'nonfiction', category: 'culture', coverUrl: "https://covers.openlibrary.org/b/id/10736970-L.jpg" },
  { title: "The Will to Change", author: "Bell Hooks", rating: 5.0, year: 2023, genre: 'nonfiction', category: 'sociology', coverUrl: "https://covers.openlibrary.org/b/id/477610-L.jpg" },
  { title: "Untamed", author: "Glennon Doyle", rating: 4.7, year: 2023, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/9295686-L.jpg" },
  { title: "Sapiens", author: "Yuval Noah Harari", rating: 4.5, year: 2023, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/8634250-L.jpg" },
  { title: "Blood Meridian", author: "Cormac McCarthy", rating: 3.6, year: 2023, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/419991-L.jpg" },
  { title: "Debt", author: "David Graeber", rating: 4.1, year: 2023, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/6299464-L.jpg" },
  { title: "The Antidote", author: "Oliver Burkeman", rating: 4.6, year: 2023, genre: 'nonfiction', category: 'philosophy', coverUrl: "https://covers.openlibrary.org/b/id/8089907-L.jpg" },
  { title: "Building a Second Brain", author: "Tiago Forte", rating: 3.7, year: 2023, genre: 'nonfiction', category: 'productivity', coverUrl: "https://covers.openlibrary.org/b/id/12372866-L.jpg" },
  { title: "The Road", author: "Cormac McCarthy", rating: 4.2, year: 2023, genre: 'fiction', category: 'novel', coverUrl: "https://covers.openlibrary.org/b/id/198120-L.jpg" },
  { title: "Behind the Beautiful Forevers", author: "Katherine Boo", rating: 4.7, year: 2023, genre: 'nonfiction', category: 'journalism', coverUrl: "https://covers.openlibrary.org/b/id/7166857-L.jpg" },
  { title: "The Shock Doctrine", author: "Naomi Klein", rating: 4.3, year: 2023, genre: 'nonfiction', category: 'politics', coverUrl: "https://covers.openlibrary.org/b/id/12586592-L.jpg" },
  { title: "Siddhartha", author: "Hermann Hesse", rating: 3.8, year: 2023, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/6562535-L.jpg" },
  { title: "Women and Power", author: "Mary Beard", rating: 3.9, year: 2023, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/10153815-L.jpg" },
  { title: "The Golden Compass", author: "Philip Pullman", rating: 4.2, year: 2023, genre: 'fiction', category: 'fantasy', coverUrl: "https://covers.openlibrary.org/b/id/15635586-L.jpg" },
  { title: "Originals", author: "Adam Grant", rating: 4.2, year: 2023, genre: 'nonfiction', category: 'business', coverUrl: "https://covers.openlibrary.org/b/id/8237054-L.jpg" },
  { title: "The Subtle Knife", author: "Philip Pullman", rating: 4.4, year: 2023, genre: 'fiction', category: 'fantasy', coverUrl: "https://covers.openlibrary.org/b/id/12614549-L.jpg" },
  { title: "The Amber Spyglass", author: "Philip Pullman", rating: 4.0, year: 2023, genre: 'fiction', category: 'fantasy', coverUrl: "https://covers.openlibrary.org/b/id/12613246-L.jpg" }
];

export const books2022: Book[] = [
  { title: "I'm Glad My Mom Died", author: "Jennette McCurdy", rating: null, year: 2022, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/12855985-L.jpg" },
  { title: "The Price of Inequality", author: "Joseph Stiglitz", rating: null, year: 2022, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/9328023-L.jpg" },
  { title: "Economics: A User's Guide", author: "Ha-Joon Chang", rating: null, year: 2022, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/8097878-L.jpg" },
  { title: "Everybody Lies", author: "Seth Stephens-Davidowitz", rating: null, year: 2022, genre: 'nonfiction', category: 'data-science', coverUrl: "https://covers.openlibrary.org/b/id/15287708-L.jpg" },
  { title: "Ultralearning", author: "Scott Young", rating: null, year: 2022, genre: 'nonfiction', category: 'productivity', coverUrl: "https://covers.openlibrary.org/b/id/10156205-L.jpg" },
  { title: "Range", author: "David Epstein", rating: null, year: 2022, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/8782615-L.jpg" },
  { title: "Solve for Happy", author: "Mo Gawdat", rating: null, year: 2022, genre: 'nonfiction', category: 'self-help', coverUrl: "https://covers.openlibrary.org/b/id/8812960-L.jpg" },
  { title: "Invisible Women", author: "Caroline Criado Perez", rating: null, year: 2022, genre: 'nonfiction', category: 'sociology', coverUrl: "https://covers.openlibrary.org/b/id/8802593-L.jpg" },
  { title: "World History for Dummies", author: "Peter Haugen", rating: null, year: 2022, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/8400625-L.jpg" },
  { title: "Misbehaving", author: "Richard Thaler", rating: null, year: 2022, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/8270508-L.jpg" },
  { title: "Nudge", author: "Richard Thaler & Cass Sunstein", rating: null, year: 2022, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/6402116-L.jpg" },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", rating: null, year: 2022, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/13290711-L.jpg" },
  { title: "The 4-Hour Work Week", author: "Tim Ferriss", rating: null, year: 2022, genre: 'nonfiction', category: 'business', coverUrl: "https://covers.openlibrary.org/b/id/539652-L.jpg" },
  { title: "The Wim Hof Method", author: "Wim Hof", rating: null, year: 2022, genre: 'nonfiction', category: 'health', coverUrl: "https://covers.openlibrary.org/b/id/10389858-L.jpg" },
  { title: "Darkness at Noon", author: "Arthur Koestler", rating: null, year: 2022, genre: 'fiction', category: 'classic', coverUrl: "https://covers.openlibrary.org/b/id/15372727-L.jpg" }
];

export const books2021: Book[] = [
  { title: "The Happiness Advantage", author: "Shawn Achor", rating: null, year: 2021, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/6938464-L.jpg" },
  { title: "Extreme Ownership", author: "Jocko Willink & Leif Babin", rating: null, year: 2021, genre: 'nonfiction', category: 'leadership', coverUrl: "https://covers.openlibrary.org/b/id/12835042-L.jpg" },
  { title: "As a Man Thinketh", author: "James Allen", rating: null, year: 2021, genre: 'nonfiction', category: 'philosophy', rereading: true, coverUrl: "https://covers.openlibrary.org/b/id/6268048-L.jpg" },
  { title: "Sell or Be Sold", author: "Grant Cardone", rating: null, year: 2021, genre: 'nonfiction', category: 'business', rereading: true, coverUrl: "https://covers.openlibrary.org/b/id/13181453-L.jpg" },
  { title: "Way of the Wolf", author: "Jordan Belfort", rating: null, year: 2021, genre: 'nonfiction', category: 'business', coverUrl: "https://covers.openlibrary.org/b/id/8814984-L.jpg" },
  { title: "Mastering Fear", author: "Brandon Webb", rating: null, year: 2021, genre: 'nonfiction', category: 'self-help' },
  { title: "7 Habits of Highly Effective People", author: "Stephen Covey", rating: null, year: 2021, genre: 'nonfiction', category: 'productivity', rereading: true, coverUrl: "https://covers.openlibrary.org/b/id/10079937-L.jpg" },
  { title: "Grit", author: "Angela Duckworth", rating: null, year: 2021, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/7438753-L.jpg" },
  { title: "Guns, Germs, and Steel", author: "Jared Diamond", rating: null, year: 2021, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/7884018-L.jpg" },
  { title: "The Rise of Theodore Roosevelt", author: "Edmund Morris", rating: null, year: 2021, genre: 'nonfiction', category: 'biography', coverUrl: "https://covers.openlibrary.org/b/id/230304-L.jpg" },
  { title: "Leadership and Self-Deception", author: "The Arbinger Institute", rating: null, year: 2021, genre: 'nonfiction', category: 'leadership', coverUrl: "https://covers.openlibrary.org/b/id/831276-L.jpg" },
  { title: "To America", author: "Stephen Ambrose", rating: null, year: 2021, genre: 'nonfiction', category: 'history', coverUrl: "https://covers.openlibrary.org/b/id/471268-L.jpg" },
  { title: "American Sniper", author: "Chris Kyle", rating: null, year: 2021, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/7029811-L.jpg" },
  { title: "Educated", author: "Tara Westover", rating: null, year: 2021, genre: 'nonfiction', category: 'memoir', coverUrl: "https://covers.openlibrary.org/b/id/8314077-L.jpg" },
  { title: "The 10X Rule", author: "Grant Cardone", rating: null, year: 2021, genre: 'nonfiction', category: 'business', coverUrl: "https://covers.openlibrary.org/b/id/9978588-L.jpg" },
  { title: "The Armchair Economist", author: "Steven Landsburg", rating: null, year: 2021, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/18920-L.jpg" },
  { title: "We Should All Be Feminists", author: "Chimamanda Ngozi Adichie", rating: null, year: 2021, genre: 'nonfiction', category: 'essay', coverUrl: "https://covers.openlibrary.org/b/id/11324542-L.jpg" },
  { title: "Give People Money", author: "Annie Lowrey", rating: null, year: 2021, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/8840711-L.jpg" },
  { title: "Naked Economics", author: "Charles Wheelan", rating: null, year: 2021, genre: 'nonfiction', category: 'economics', coverUrl: "https://covers.openlibrary.org/b/id/247593-L.jpg" },
  { title: "The Molecule of More", author: "Daniel Z. Lieberman", rating: null, year: 2021, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/10648753-L.jpg" },
  { title: "Influence: The Psychology of Persuasion", author: "Robert Cialdini", rating: null, year: 2021, genre: 'nonfiction', category: 'psychology', coverUrl: "https://covers.openlibrary.org/b/id/431011-L.jpg" }
];

export const allBooks: Book[] = [
  ...books2026,
  ...books2025,
  ...books2024,
  ...books2023,
  ...books2022,
  ...books2021
];

// Favorites: every book rated FAVORITE_MIN_RATING or higher, minus explicit
// exclusions. Ratings drive this list but are never displayed on the site.
export const FAVORITE_MIN_RATING = 4.5;

const FAVORITE_EXCLUSIONS = new Set(["21 Lessons for the 21st Century"]);

// Treat "Ages of American Capitalism (Pt. 4)" and a reread of the same title
// as one book.
function canonicalTitle(title: string): string {
  return title.replace(/\s*\(.*?\)\s*/g, " ").trim().toLowerCase();
}

function buildFavorites(books: Book[]): Book[] {
  const byTitle = new Map<string, Book>();
  for (const book of books) {
    if (book.rating === null || book.rating < FAVORITE_MIN_RATING) continue;
    if (FAVORITE_EXCLUSIONS.has(book.title)) continue;
    const key = canonicalTitle(book.title);
    const existing = byTitle.get(key);
    // Keep the highest-rated entry; on a tie keep the first read.
    if (
      !existing ||
      book.rating! > existing.rating! ||
      (book.rating === existing.rating && book.year < existing.year)
    ) {
      byTitle.set(key, book);
    }
  }
  return [...byTitle.values()].sort(
    (a, b) => b.rating! - a.rating! || b.year - a.year
  );
}

export const favoriteBooks: Book[] = buildFavorites(allBooks);
