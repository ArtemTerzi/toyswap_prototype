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

  // Core Data
  toys: Toy[];
  wishlists: Wishlist[];
  matches: Match[];
  chats: Chat[];
  messages: Message[];
  reviews: Review[];

  // Active Chat / Match selection
  activeChatId: string;
  setActiveChatId: (id: string) => void;

  // Actions
  addToy: (toyData: {
    title: string;
    category: ToyCategory;
    target_age_group: TargetAgeGroup;
    condition: ToyCondition;
    defects_description?: string;
    photoUrl?: string;
  }) => { newToy: Toy; newMatch?: Match };

  updateWishlist: (
    desiredCategories: ToyCategory[],
    desiredAgeGroups: TargetAgeGroup[]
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
  const [activeChatId, setActiveChatId] = useState<string>('chat-match-1');

  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [toys, setToys] = useState<Toy[]>(INITIAL_TOYS);
  const [wishlists, setWishlists] = useState<Wishlist[]>(INITIAL_WISHLISTS);
  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES);
  const [chats, setChats] = useState<Chat[]>(INITIAL_CHATS);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const currentUser = useMemo(() => {
    return users.find(u => u.id === currentUserId) || users[0];
  }, [users, currentUserId]);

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
  }) => {
    const newToy: Toy = {
      id: `toy-${Date.now()}`,
      user_id: currentUser.id,
      title: toyData.title,
      category: toyData.category,
      target_age_group: toyData.target_age_group,
      condition: toyData.condition,
      defects_description: toyData.defects_description || '',
      photos: [toyData.photoUrl || carcassonneGame],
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

  const updateWishlist = (
    desiredCategories: ToyCategory[],
    desiredAgeGroups: TargetAgeGroup[]
  ) => {
    setWishlists(prev => {
      const idx = prev.findIndex(w => w.user_id === currentUser.id);
      const updated: Wishlist = {
        id: idx >= 0 ? prev[idx].id : `wish-${Date.now()}`,
        user_id: currentUser.id,
        desired_categories: desiredCategories,
        desired_age_groups: desiredAgeGroups,
        updated_at: new Date().toISOString(),
      };
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = updated;
        return next;
      }
      return [...prev, updated];
    });
    showToast('Побажання збережено! Алгоритм оновив чергу збігів.');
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
      tags = dataOrMatchId.tags || ['0 грн обмін'];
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

  const resetDemoData = () => {
    setUsers(INITIAL_USERS);
    setToys(INITIAL_TOYS);
    setWishlists(INITIAL_WISHLISTS);
    setMatches(INITIAL_MATCHES);
    setChats(INITIAL_CHATS);
    setMessages(INITIAL_MESSAGES);
    setReviews(INITIAL_REVIEWS);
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
        toys,
        wishlists,
        matches,
        chats,
        messages,
        reviews,
        activeChatId,
        setActiveChatId,
        addToy,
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
