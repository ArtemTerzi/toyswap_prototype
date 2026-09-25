import React, { createContext, useContext, useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import {
  User,
  Toy,
  Wishlist,
  Match,
  Chat,
  Message,
  Review,
  AppScreen,
  ToyCategory,
  TargetAgeGroup,
  ToyCondition,
  Achievement,
  PartnerItem,
  PartnerVoucher,
} from '../types';
import carcassonneGame from '../assets/images/carcassonne_game_1790189255537.jpg';
import {
  INITIAL_USERS,
  INITIAL_TOYS,
  INITIAL_WISHLISTS,
  INITIAL_MATCHES,
  INITIAL_CHATS,
  INITIAL_MESSAGES,
  INITIAL_REVIEWS,
  INITIAL_ACHIEVEMENTS,
  INITIAL_PARTNER_ITEMS,
} from '../data/mockData';

interface AppContextType {
  // Navigation
  activeScreen: AppScreen;
  setActiveScreen: (screen: AppScreen) => void;
  openReviewModal: boolean;
  setOpenReviewModal: (open: boolean) => void;

  // Pitch Mode & Viewport
  isMobileFrame: boolean;
  setIsMobileFrame: (val: boolean) => void;
  triggerMatchCelebration: () => void;

  // Auth / Active User
  currentUser: User;
  setCurrentUserId: (id: string) => void;
  allUsers: User[];

  // Profile Viewing (own or another parent)
  viewingUserId: string | null;
  setViewingUserId: (id: string | null) => void;
  openUserProfile: (userId: string) => void;

  // Core Data
  toys: Toy[];
  wishlists: Wishlist[];
  matches: Match[];
  chats: Chat[];
  messages: Message[];
  reviews: Review[];

  // Achievements & Gamification
  achievements: Achievement[];
  claimAchievement: (achievementId: string) => void;

  // Currency & Charity & Partners
  addSwapyky: (amount: number, reason: string) => void;
  donateToyToCharity: (toyId: string, foundationName?: string) => void;
  simulate120Days: (toyId: string) => void;
  partnerItems: PartnerItem[];
  userVouchers: PartnerVoucher[];
  spendSwapykyOnPartner: (partnerItem: PartnerItem, swapykyAmount: number) => PartnerVoucher;

  // Premium Features
  togglePremium: (plan?: 'monthly' | 'yearly') => void;
  activatePremiumPlan: (plan: 'monthly' | 'yearly') => void;
  activatePremiumWithCoins: (cost?: number) => boolean;
  isPremiumModalOpen: boolean;
  setIsPremiumModalOpen: (val: boolean) => void;
  premiumModalTriggerFilter?: string;
  setPremiumModalTriggerFilter: (name?: string) => void;
  openPremiumPrompt: (filterName?: string) => void;

  // Active Chat / Match selection
  activeChatId: string;
  setActiveChatId: (id: string) => void;
  activeMatchId: string | null;
  setActiveMatchId: (id: string | null) => void;

  // Actions
  addToy: (toyData: {
    title: string;
    category: ToyCategory;
    target_age_group: TargetAgeGroup;
    condition: ToyCondition;
    defects_description?: string;
    photoUrl?: string;
    photos?: string[];
  }) => { newToy: Toy; newMatch?: Match };

  updateToy: (
    toyId: string,
    updatedData: Partial<{
      title: string;
      category: ToyCategory;
      target_age_group: TargetAgeGroup;
      condition: ToyCondition;
      defects_description: string;
    }>
  ) => void;

  deleteToy: (toyId: string) => void;

  switchMatchMyToy: (matchId: string, newMyToyId: string) => void;
  switchMatchPartnerToy: (matchId: string, newPartnerToyId: string) => void;
  initiateSwapWithToy: (targetToyId: string, offeredToyId: string) => string;

  updateWishlist: (
    desiredCategories: ToyCategory[],
    desiredAgeGroups: TargetAgeGroup[],
    precisionFilters?: {
      max_distance_km?: number | null;
      min_condition?: ToyCondition | null;
      min_parent_rating?: number | null;
      only_verified_parents?: boolean;
      eco_materials_only?: boolean;
      no_small_parts?: boolean;
      delivery_preference?: 'any' | 'park_meetup' | 'post_box';
    }
  ) => void;
  acceptMatch: (matchId: string) => void;
  declineMatch: (matchId: string) => void;
  confirmSwapDeal: (chatId: string) => void;
  sendMessage: (chatId: string, text: string) => void;
  submitReview: (
    dataOrMatchId:
      | string
      | {
          match_id: string;
          rating: number;
          comment: string;
          tags?: string[];
          reviewed_user_id?: string;
        },
    rating?: number,
    comment?: string,
    tags?: string[]
  ) => void;
  resetDemoData: () => void;

  // Notification Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activeScreen, setActiveScreen] = useState<AppScreen>('landing');
  const [openReviewModal, setOpenReviewModal] = useState<boolean>(false);
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(false);
  const [currentUserId, setCurrentUserId] = useState<string>('user-olena');
  const [viewingUserId, setViewingUserId] = useState<string | null>(null);
  const [activeChatId, setActiveChatId] = useState<string>('chat-match-1');
  const [activeMatchId, setActiveMatchId] = useState<string | null>(null);

  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [toys, setToys] = useState<Toy[]>(INITIAL_TOYS);
  const [wishlists, setWishlists] = useState<Wishlist[]>(INITIAL_WISHLISTS);
  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES);
  const [chats, setChats] = useState<Chat[]>(INITIAL_CHATS);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [partnerItems] = useState<PartnerItem[]>(INITIAL_PARTNER_ITEMS);
  const [userVouchers, setUserVouchers] = useState<PartnerVoucher[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState<boolean>(false);
  const [premiumModalTriggerFilter, setPremiumModalTriggerFilter] = useState<string | undefined>(undefined);

  const currentUser = useMemo(() => {
    return users.find(u => u.id === currentUserId) || users[0];
  }, [users, currentUserId]);

  const openUserProfile = (userId: string) => {
    setViewingUserId(userId);
    setActiveScreen('profile');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const triggerMatchCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4F46E5', '#0D9488', '#F59E0B', '#EC4899'],
    });
  };

  // Run mutual match algorithm check
  const runMatchingAlgorithm = (
    currentToy: Toy,
    existingToys: Toy[],
    currentWishlist: Wishlist,
    allWishlists: Wishlist[],
    allUsersList: User[]
  ): Match | undefined => {
    const ownerUser = allUsersList.find(u => u.id === currentToy.user_id);
    if (!ownerUser) return undefined;

    // Search for candidates
    for (const otherToy of existingToys) {
      if (
        otherToy.user_id === currentToy.user_id ||
        otherToy.status !== 'active'
      )
        continue;
      const otherUser = allUsersList.find(u => u.id === otherToy.user_id);
      if (
        !otherUser ||
        otherUser.city.toLowerCase() !== ownerUser.city.toLowerCase()
      )
        continue;

      const otherWishlist = allWishlists.find(
        w => w.user_id === otherToy.user_id
      );
      if (!otherWishlist) continue;

      // Check condition A: other user wants current toy
      const otherWantsCurrent =
        otherWishlist.desired_categories.includes(currentToy.category) &&
        otherWishlist.desired_age_groups.includes(currentToy.target_age_group);

      // Check condition B: current user wants other toy
      const currentWantsOther =
        currentWishlist.desired_categories.includes(otherToy.category) &&
        currentWishlist.desired_age_groups.includes(otherToy.target_age_group);

      if (otherWantsCurrent && currentWantsOther) {
        const newMatch: Match = {
          id: `match-${Date.now()}`,
          user_1_id: currentToy.user_id,
          toy_1_id: currentToy.id,
          user_2_id: otherToy.user_id,
          toy_2_id: otherToy.id,
          status: 'suggested',
          created_at: new Date().toISOString(),
          matchScore: 97,
        };
        return newMatch;
      }
    }
    return undefined;
  };

  const addToy = (toyData: {
    title: string;
    category: ToyCategory;
    target_age_group: TargetAgeGroup;
    condition: ToyCondition;
    defects_description?: string;
    photoUrl?: string;
    photos?: string[];
  }) => {
    const photoList =
      toyData.photos && toyData.photos.length > 0
        ? toyData.photos
        : [toyData.photoUrl || carcassonneGame];

    const newToy: Toy = {
      id: `toy-${Date.now()}`,
      user_id: currentUser.id,
      title: toyData.title,
      category: toyData.category,
      target_age_group: toyData.target_age_group,
      condition: toyData.condition,
      defects_description: toyData.defects_description || '',
      photos: photoList,
      status: 'active',
      created_at: new Date().toISOString(),
    };

    const currentWish = wishlists.find(w => w.user_id === currentUser.id) || {
      id: `w-${Date.now()}`,
      user_id: currentUser.id,
      desired_categories: ['Constructors', 'Educational'],
      desired_age_groups: ['1-3', '3-5'],
      updated_at: new Date().toISOString(),
    };

    const detectedMatch = runMatchingAlgorithm(
      newToy,
      toys,
      currentWish,
      wishlists,
      users
    );

    setToys(prev => [newToy, ...prev]);

    if (detectedMatch) {
      setMatches(prev => [detectedMatch, ...prev]);
      triggerMatchCelebration();
      showToast('🎉 Знайдено новий 1-до-1 взаємний збіг у вашому місті!');
      return { newToy, newMatch: detectedMatch };
    } else {
      showToast('Іграшку успішно опубліковано! Алгоритм шукає збіги...');
      return { newToy };
    }
  };

  const updateToy = (
    toyId: string,
    updatedData: Partial<{
      title: string;
      category: ToyCategory;
      target_age_group: TargetAgeGroup;
      condition: ToyCondition;
      defects_description: string;
    }>
  ) => {
    setToys(prev =>
      prev.map(t => {
        if (t.id === toyId && t.user_id === currentUser.id) {
          return {
            ...t,
            ...updatedData,
          };
        }
        return t;
      })
    );
    showToast('Дані іграшки успішно оновлено!');
  };

  const deleteToy = (toyId: string) => {
    const toyToDelete = toys.find(t => t.id === toyId && t.user_id === currentUser.id);
    if (!toyToDelete) return;

    setToys(prev => prev.filter(t => t.id !== toyId));

    // Also remove or clean up any matches referencing this toy
    setMatches(prev =>
      prev.filter(m => m.toy_1_id !== toyId && m.toy_2_id !== toyId)
    );

    showToast(`Іграшку «${toyToDelete.title}» успішно видалено`);
  };

  const switchMatchMyToy = (matchId: string, newMyToyId: string) => {
    setMatches(prev =>
      prev.map(m => {
        if (m.id === matchId) {
          const isUser1 = m.user_1_id === currentUser.id;
          return {
            ...m,
            toy_1_id: isUser1 ? newMyToyId : m.toy_1_id,
            toy_2_id: isUser1 ? m.toy_2_id : newMyToyId,
          };
        }
        return m;
      })
    );
    const targetToy = toys.find(t => t.id === newMyToyId);
    showToast(`Ви запропонували для обміну: ${targetToy?.title || 'іграшку'}`);
  };

  const switchMatchPartnerToy = (matchId: string, newPartnerToyId: string) => {
    setMatches(prev =>
      prev.map(m => {
        if (m.id === matchId) {
          const isUser1 = m.user_1_id === currentUser.id;
          return {
            ...m,
            toy_1_id: isUser1 ? m.toy_1_id : newPartnerToyId,
            toy_2_id: isUser1 ? newPartnerToyId : m.toy_2_id,
          };
        }
        return m;
      })
    );
    const targetToy = toys.find(t => t.id === newPartnerToyId);
    showToast(`Вибрано для обміну: ${targetToy?.title || 'іграшка'}`);
  };

  const initiateSwapWithToy = (targetToyId: string, offeredToyId: string): string => {
    const targetToy = toys.find(t => t.id === targetToyId);
    const offeredToy = toys.find(t => t.id === offeredToyId);
    if (!targetToy || !offeredToy) return '';

    // Check if match already exists
    const existing = matches.find(
      m =>
        ((m.user_1_id === currentUser.id && m.toy_1_id === offeredToyId && m.toy_2_id === targetToyId) ||
         (m.user_2_id === currentUser.id && m.toy_2_id === offeredToyId && m.toy_1_id === targetToyId) ||
         (m.toy_1_id === targetToyId && m.toy_2_id === offeredToyId) ||
         (m.toy_2_id === targetToyId && m.toy_1_id === offeredToyId)) &&
        m.status !== 'declined'
    );

    if (existing) {
      setActiveMatchId(existing.id);
      showToast('Вже є активний взаємний збіг для цієї пари іграшок!');
      return existing.id;
    }

    const newMatchId = `match-direct-${Date.now()}`;
    const newMatch: Match = {
      id: newMatchId,
      user_1_id: currentUser.id,
      toy_1_id: offeredToyId,
      user_2_id: targetToy.user_id,
      toy_2_id: targetToy.id,
      status: 'suggested',
      created_at: new Date().toISOString(),
      matchScore: 97,
    };

    setMatches(prev => [newMatch, ...prev]);
    setActiveMatchId(newMatchId);
    triggerMatchCelebration();
    showToast(`🎉 Пропозицію обміну створено! Перевірте збіг у розділі «Взаємні збіги».`);
    return newMatchId;
  };

  const openPremiumPrompt = (filterName?: string) => {
    setPremiumModalTriggerFilter(filterName);
    setIsPremiumModalOpen(true);
  };

  const togglePremium = (plan: 'monthly' | 'yearly' = 'yearly') => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id === currentUser.id) {
          const nextState = !u.is_premium;
          return {
            ...u,
            is_premium: nextState,
            premium_plan: nextState ? plan : null,
          };
        }
        return u;
      })
    );
  };

  const activatePremiumPlan = (plan: 'monthly' | 'yearly') => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id === currentUser.id) {
          return {
            ...u,
            is_premium: true,
            premium_plan: plan,
          };
        }
        return u;
      })
    );
    triggerMatchCelebration();
    showToast(
      plan === 'yearly'
        ? '👑 Оформлено річну підписку за 20$ (замість 24$)! ToySwap Premium успішно активовано.'
        : '👑 Оформлено підписку за 2$ на місяць! ToySwap Premium успішно активовано.'
    );
  };

  const activatePremiumWithCoins = (cost: number = 50): boolean => {
    const currentBal = currentUser.swapyky_balance || 0;
    if (currentBal < cost) {
      showToast(`Недостатньо монет! Потрібно ${cost} монет, а у вас ${currentBal}.`);
      return false;
    }

    setUsers(prev =>
      prev.map(u => {
        if (u.id === currentUser.id) {
          return {
            ...u,
            swapyky_balance: currentBal - cost,
            is_premium: true,
          };
        }
        return u;
      })
    );
    return true;
  };

  const updateWishlist = (
    desiredCategories: ToyCategory[],
    desiredAgeGroups: TargetAgeGroup[],
    precisionFilters?: {
      max_distance_km?: number | null;
      min_condition?: ToyCondition | null;
      min_parent_rating?: number | null;
      only_verified_parents?: boolean;
      eco_materials_only?: boolean;
      no_small_parts?: boolean;
      delivery_preference?: 'any' | 'park_meetup' | 'post_box';
    }
  ) => {
    setWishlists(prev => {
      const idx = prev.findIndex(w => w.user_id === currentUser.id);
      const existing = idx >= 0 ? prev[idx] : undefined;
      const updated: Wishlist = {
        id: existing ? existing.id : `wish-${Date.now()}`,
        user_id: currentUser.id,
        desired_categories: desiredCategories,
        desired_age_groups: desiredAgeGroups,
        max_distance_km: precisionFilters ? precisionFilters.max_distance_km : existing?.max_distance_km,
        min_condition: precisionFilters ? precisionFilters.min_condition : existing?.min_condition,
        min_parent_rating: precisionFilters ? precisionFilters.min_parent_rating : existing?.min_parent_rating,
        only_verified_parents: precisionFilters ? precisionFilters.only_verified_parents : existing?.only_verified_parents,
        eco_materials_only: precisionFilters ? precisionFilters.eco_materials_only : existing?.eco_materials_only,
        no_small_parts: precisionFilters ? precisionFilters.no_small_parts : existing?.no_small_parts,
        delivery_preference: precisionFilters ? precisionFilters.delivery_preference : existing?.delivery_preference,
        updated_at: new Date().toISOString(),
      };
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = updated;
        return next;
      }
      return [...prev, updated];
    });
    showToast('Побажання та фільтри збережено! Чергу збігів оновлено.');
  };

  const acceptMatch = (matchId: string) => {
    setMatches(prev =>
      prev.map(m => {
        if (m.id === matchId) {
          return { ...m, status: 'mutual_accepted' };
        }
        return m;
      })
    );

    // ensure chat exists
    let targetChat = chats.find(c => c.match_id === matchId);
    if (!targetChat) {
      const theMatch = matches.find(m => m.id === matchId);
      if (theMatch) {
        const newChat: Chat = {
          id: `chat-${Date.now()}`,
          match_id: matchId,
          user_1_id: theMatch.user_1_id,
          user_2_id: theMatch.user_2_id,
          status: 'active',
          created_at: new Date().toISOString(),
        };
        setChats(c => [newChat, ...c]);
        targetChat = newChat;

        // add welcome system message
        const welcomeMsg: Message = {
          id: `msg-${Date.now()}`,
          chat_id: newChat.id,
          sender_id: 'system',
          text: '🎉 Взаємний збіг прийнято обома батьками! Домовтеся про передачу іграшок у чаті.',
          is_system_message: true,
          created_at: new Date().toISOString(),
        };
        setMessages(msgs => [...msgs, welcomeMsg]);
      }
    }

    if (targetChat) {
      setActiveChatId(targetChat.id);
    }
    triggerMatchCelebration();
    showToast('✨ Обмін узгоджено! Створено захищений чат для домовленості.');
  };

  const declineMatch = (matchId: string) => {
    setMatches(prev =>
      prev.map(m => (m.id === matchId ? { ...m, status: 'declined' } : m))
    );
    showToast('Пропозицію обміну пропущено.');
  };

  const confirmSwapDeal = (chatId: string) => {
    setChats(prev =>
      prev.map(c => {
        if (c.id === chatId) {
          return {
            ...c,
            status: 'closed',
            is_completed: true,
            confirmed_by_user1: true,
            confirmed_by_user2: true,
          };
        }
        return c;
      })
    );

    const completionMsg: Message = {
      id: `msg-${Date.now()}`,
      chat_id: chatId,
      sender_id: 'system',
      text: '🤝 Обидві сторони підтвердили успішний обмін! Угода завершена. Будь ласка, залиште відгук.',
      is_system_message: true,
      created_at: new Date().toISOString(),
    };
    setMessages(prev => [...prev, completionMsg]);
    triggerMatchCelebration();
    setOpenReviewModal(true);
  };

  const sendMessage = (chatId: string, text: string) => {
    if (!text.trim()) return;
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      chat_id: chatId,
      sender_id: currentUser.id,
      text: text.trim(),
      created_at: new Date().toISOString(),
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const submitReview = (
    dataOrMatchId:
      | string
      | {
          match_id: string;
          rating: number;
          comment: string;
          tags?: string[];
          reviewed_user_id?: string;
        },
    ratingArg?: number,
    commentArg?: string,
    tagsArg?: string[]
  ) => {
    let matchId: string;
    let rating: number;
    let comment: string;
    let tags: string[];
    let customReviewedUserId: string | undefined;

    if (typeof dataOrMatchId === 'object') {
      matchId = dataOrMatchId.match_id;
      rating = dataOrMatchId.rating;
      comment = dataOrMatchId.comment;
      tags = dataOrMatchId.tags || ['Чесний обмін'];
      customReviewedUserId = dataOrMatchId.reviewed_user_id;
    } else {
      matchId = dataOrMatchId;
      rating = ratingArg || 5;
      comment = commentArg || '';
      tags = tagsArg || [];
    }

    const targetChat = chats.find(c => c.match_id === matchId);
    const partnerId =
      customReviewedUserId ||
      (targetChat && targetChat.user_1_id === currentUser.id
        ? targetChat.user_2_id
        : targetChat?.user_1_id || 'user-andriy');

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      match_id: matchId,
      reviewer_id: currentUser.id,
      reviewed_user_id: partnerId,
      rating,
      comment,
      tags,
      created_at: new Date().toISOString(),
    };

    setReviews(prev => [newRev, ...prev]);

    // Update recipient user deals_completed & rating
    setUsers(prev =>
      prev.map(u => {
        if (u.id === partnerId) {
          const newDeals = u.deals_completed + 1;
          const newRating = Number(
            ((u.rating_avg * u.deals_completed + rating) / newDeals).toFixed(1)
          );
          return {
            ...u,
            deals_completed: newDeals,
            rating_avg: newRating,
          };
        }
        if (u.id === currentUser.id) {
          return {
            ...u,
            deals_completed: u.deals_completed + 1,
          };
        }
        return u;
      })
    );

    setOpenReviewModal(false);
    triggerMatchCelebration();
    showToast('Дякуємо! Ваш відгук опубліковано, рейтинг партнера оновлено ⭐');
  };

  const addSwapyky = (amount: number, reason: string) => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id === currentUser.id) {
          return {
            ...u,
            swapyky_balance: (u.swapyky_balance || 0) + amount,
          };
        }
        return u;
      })
    );
    showToast(`🪙 +${amount} нараховано (${reason})!`);
  };

  const donateToyToCharity = (toyId: string, foundationName: string = '«Діти Героїв»') => {
    const toy = toys.find(t => t.id === toyId);
    if (!toy) return;

    const REWARD = 100;
    setUsers(prev =>
      prev.map(u => {
        if (u.id === currentUser.id) {
          return {
            ...u,
            swapyky_balance: (u.swapyky_balance || 0) + REWARD,
            donated_to_charity_count: (u.donated_to_charity_count || 0) + 1,
          };
        }
        return u;
      })
    );

    setToys(prev =>
      prev.map(t => (t.id === toyId ? { ...t, status: 'donated_charity' as const } : t))
    );

    setAchievements(prev =>
      prev.map(ach => {
        if (ach.id === 'ach-charity') {
          const newProgress = ach.current_progress + 1;
          return {
            ...ach,
            current_progress: newProgress,
            is_unlocked: newProgress >= ach.target_progress,
          };
        }
        return ach;
      })
    );

    triggerMatchCelebration();
    showToast(`❤️ Іграшку «${toy.title}» передано у фонд ${foundationName}! Вам нараховано +${REWARD} на баланс.`);
  };

  const simulate120Days = (toyId: string) => {
    const date125DaysAgo = new Date(Date.now() - 125 * 24 * 60 * 60 * 1000).toISOString();
    setToys(prev =>
      prev.map(t => (t.id === toyId ? { ...t, created_at: date125DaysAgo, status: 'active' as const } : t))
    );
    showToast('🕒 Встановлено: 125 днів на поличці! Тепер доступна передача на благодійність.');
  };

  const claimAchievement = (achievementId: string) => {
    const ach = achievements.find(a => a.id === achievementId);
    if (!ach || !ach.is_unlocked || ach.is_claimed) return;

    setAchievements(prev =>
      prev.map(a => (a.id === achievementId ? { ...a, is_claimed: true } : a))
    );

    setUsers(prev =>
      prev.map(u => {
        if (u.id === currentUser.id) {
          return {
            ...u,
            swapyky_balance: (u.swapyky_balance || 0) + ach.reward_swapyky,
          };
        }
        return u;
      })
    );

    triggerMatchCelebration();
    showToast(`🏆 Ачівку «${ach.title}» забрано! +${ach.reward_swapyky} додано до балансу.`);
  };

  const spendSwapykyOnPartner = (partnerItem: PartnerItem, swapykyAmount: number): PartnerVoucher => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id === currentUser.id) {
          return {
            ...u,
            swapyky_balance: Math.max(0, (u.swapyky_balance || 0) - swapykyAmount),
          };
        }
        return u;
      })
    );

    const prefix = partnerItem.partner_name.includes('Будинок') ? 'BI' :
                   partnerItem.partner_name.includes('Антошка') ? 'ANT' :
                   partnerItem.partner_name.includes('Kiddisvit') ? 'KID' :
                   partnerItem.partner_name.includes('Panama') ? 'PAN' : 'SWAP';
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const code = `SWAP-${prefix}-${randomSuffix}`;

    const newVoucher: PartnerVoucher = {
      id: `voucher-${Date.now()}`,
      user_id: currentUser.id,
      item_id: partnerItem.id,
      item_title: partnerItem.title,
      partner_name: partnerItem.partner_name,
      swapyky_spent: swapykyAmount,
      discount_amount_uah: swapykyAmount,
      voucher_code: code,
      created_at: new Date().toISOString(),
      status: 'active',
    };

    setUserVouchers(prev => [newVoucher, ...prev]);
    triggerMatchCelebration();
    showToast(`🎁 Списано ${swapykyAmount} монет! Ваш промокод: ${code}`);

    return newVoucher;
  };

  const resetDemoData = () => {
    setUsers(INITIAL_USERS);
    setToys(INITIAL_TOYS);
    setWishlists(INITIAL_WISHLISTS);
    setMatches(INITIAL_MATCHES);
    setChats(INITIAL_CHATS);
    setMessages(INITIAL_MESSAGES);
    setReviews(INITIAL_REVIEWS);
    setAchievements(INITIAL_ACHIEVEMENTS);
    setUserVouchers([]);
    setCurrentUserId('user-olena');
    setActiveScreen('landing');
    setOpenReviewModal(false);
    showToast('Дані прототипу скинуто до початкових.');
  };

  return (
    <AppContext.Provider
      value={{
        activeScreen,
        setActiveScreen,
        openReviewModal,
        setOpenReviewModal,
        isMobileFrame,
        setIsMobileFrame,
        triggerMatchCelebration,
        currentUser,
        setCurrentUserId,
        allUsers: users,
        viewingUserId,
        setViewingUserId,
        openUserProfile,
        toys,
        wishlists,
        matches,
        chats,
        messages,
        reviews,
        achievements,
        claimAchievement,
        addSwapyky,
        donateToyToCharity,
        simulate120Days,
        partnerItems,
        userVouchers,
        spendSwapykyOnPartner,
        togglePremium,
        activatePremiumPlan,
        activatePremiumWithCoins,
        isPremiumModalOpen,
        setIsPremiumModalOpen,
        premiumModalTriggerFilter,
        setPremiumModalTriggerFilter,
        openPremiumPrompt,
        activeChatId,
        setActiveChatId,
        activeMatchId,
        setActiveMatchId,
        addToy,
        updateToy,
        deleteToy,
        switchMatchMyToy,
        switchMatchPartnerToy,
        initiateSwapWithToy,
        updateWishlist,
        acceptMatch,
        declineMatch,
        confirmSwapDeal,
        sendMessage,
        submitReview,
        resetDemoData,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
