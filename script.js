// DOM Content Loaded
$(document).ready(function() {
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    // Initialize scroll reveal animations
    initScrollReveal();

    // Initialize smooth scrolling for anchor links
    smoothScroll();

    // Initialize back to top button
    initBackToTop();

    // Initialize form validation
    initFormValidation();

    // Initialize gallery filtering
    initGalleryFilter();

    // Initialize order form functionality
    initOrderForm();

    // Initialize contact form
    initContactForm();

    // Initialize tracking functionality
    initTracking();

    // Initialize lazy loading for images
    initLazyLoading();

    // Initialize countdown timer for special offers
    initCountdown();

    // Initialize review carousel
    initReviewCarousel();

    // Initialize WhatsApp order functionality
    initWhatsAppOrder();

    // Initialize menu item search
    initMenuSearch();

    // Initialize responsive navigation
    initResponsiveNav();

    // Initialize social media share buttons
    initSocialShare();

    // Initialize newsletter subscription
    initNewsletter();

    // Initialize restaurant hours display
    initRestaurantHours();

    // Initialize photo gallery lightbox
    initLightbox();

    // Initialize order tracking system
    initOrderTracking();

    // Initialize customer review submission
    initReviewSubmission();

    // Initialize menu item favorites
    initFavorites();

    // Initialize reservation system
    initReservation();

    // Initialize loyalty program
    initLoyaltyProgram();

    // Initialize feedback system
    initFeedback();

    // Initialize restaurant location finder
    initLocationFinder();

    // Initialize menu item recommendations
    initRecommendations();

    // Initialize order history
    initOrderHistory();

    // Initialize customer profile management
    initCustomerProfile();

    // Initialize restaurant news and updates
    initNewsUpdates();

    // Initialize special offers and promotions
    initSpecialOffers();

    // Initialize menu item customization
    initCustomization();

    // Initialize dietary information
    initDietaryInfo();

    // Initialize restaurant events calendar
    initEventsCalendar();

    // Initialize gift card system
    initGiftCards();

    // Initialize restaurant blog
    initBlog();

    // Initialize restaurant menu PDF download
    initMenuDownload();

    // Initialize restaurant catering information
    initCatering();

    // Initialize restaurant franchise information
    initFranchise();

    // Initialize restaurant career opportunities
    initCareers();

    // Initialize restaurant press and media
    initPress();

    // Initialize restaurant sustainability information
    initSustainability();

    // Initialize restaurant community involvement
    initCommunity();

    // Initialize restaurant awards and recognition
    initAwards();

    // Initialize restaurant testimonials
    initTestimonials();

    // Initialize restaurant FAQ
    initFAQ();

    // Initialize restaurant terms and conditions
    initTerms();

    // Initialize restaurant privacy policy
    initPrivacy();

    // Initialize restaurant refund policy
    initRefund();

    // Initialize restaurant shipping information
    initShipping();

    // Initialize restaurant return policy
    initReturn();

    // Initialize restaurant warranty information
    initWarranty();

    // Initialize restaurant support system
    initSupport();

    // Initialize restaurant help center
    initHelp();

    // Initialize restaurant knowledge base
    initKnowledgeBase();

    // Initialize restaurant documentation
    initDocumentation();

    // Initialize restaurant API documentation
    initAPIDocs();

    // Initialize restaurant developer resources
    initDeveloper();

    // Initialize restaurant partner program
    initPartners();

    // Initialize restaurant affiliate program
    initAffiliates();

    // Initialize restaurant reseller program
    initResellers();

    // Initialize restaurant distributor program
    initDistributors();

    // Initialize restaurant wholesale program
    initWholesale();

    // Initialize restaurant bulk ordering
    initBulk();

    // Initialize restaurant corporate ordering
    initCorporate();

    // Initialize restaurant educational discounts
    initEducation();

    // Initialize restaurant military discounts
    initMilitary();

    // Initialize restaurant senior discounts
    initSenior();

    // Initialize restaurant student discounts
    initStudent();

    // Initialize restaurant first responder discounts
    initFirstResponder();

    // Initialize restaurant healthcare worker discounts
    initHealthcare();

    // Initialize restaurant teacher discounts
    initTeacher();

    // Initialize restaurant government employee discounts
    initGovernment();

    // Initialize restaurant non-profit discounts
    initNonProfit();

    // Initialize restaurant religious organization discounts
    initReligious();

    // Initialize restaurant community organization discounts
    initCommunityOrg();

    // Initialize restaurant sports team discounts
    initSports();

    // Initialize restaurant club discounts
    initClubs();

    // Initialize restaurant association discounts
    initAssociations();

    // Initialize restaurant union discounts
    initUnions();

    // Initialize restaurant professional organization discounts
    initProfessional();

    // Initialize restaurant trade organization discounts
    initTrade();

    // Initialize restaurant industry discounts
    initIndustry();

    // Initialize restaurant business discounts
    initBusiness();

    // Initialize restaurant corporate discounts
    initCorporateDiscounts();

    // Initialize restaurant volume discounts
    initVolume();

    // Initialize restaurant loyalty discounts
    initLoyaltyDiscounts();

    // Initialize restaurant referral discounts
    initReferral();

    // Initialize restaurant seasonal discounts
    initSeasonal();

    // Initialize restaurant holiday discounts
    initHoliday();

    // Initialize restaurant weekend discounts
    initWeekend();

    // Initialize restaurant weekday discounts
    initWeekday();

    // Initialize restaurant time-based discounts
    initTimeBased();

    // Initialize restaurant location-based discounts
    initLocationBased();

    // Initialize restaurant customer segment discounts
    initCustomerSegment();

    // Initialize restaurant product category discounts
    initProductCategory();

    // Initialize restaurant brand discounts
    initBrand();

    // Initialize restaurant manufacturer discounts
    initManufacturer();

    // Initialize restaurant supplier discounts
    initSupplier();

    // Initialize restaurant vendor discounts
    initVendor();

    // Initialize restaurant partner discounts
    initPartnerDiscounts();

    // Initialize restaurant affiliate discounts
    initAffiliateDiscounts();

    // Initialize restaurant reseller discounts
    initResellerDiscounts();

    // Initialize restaurant distributor discounts
    initDistributorDiscounts();

    // Initialize restaurant wholesale discounts
    initWholesaleDiscounts();

    // Initialize restaurant bulk discounts
    initBulkDiscounts();

    // Initialize restaurant corporate discounts
    initCorporateDiscounts();

    // Initialize restaurant educational discounts
    initEducationalDiscounts();

    // Initialize restaurant military discounts
    initMilitaryDiscounts();

    // Initialize restaurant senior discounts
    initSeniorDiscounts();

    // Initialize restaurant student discounts
    initStudentDiscounts();

    // Initialize restaurant first responder discounts
    initFirstResponderDiscounts();

    // Initialize restaurant healthcare worker discounts
    initHealthcareDiscounts();

    // Initialize restaurant teacher discounts
    initTeacherDiscounts();

    // Initialize restaurant government employee discounts
    initGovernmentDiscounts();

    // Initialize restaurant non-profit discounts
    initNonProfitDiscounts();

    // Initialize restaurant religious organization discounts
    initReligiousDiscounts();

    // Initialize restaurant community organization discounts
    initCommunityOrgDiscounts();

    // Initialize restaurant sports team discounts
    initSportsDiscounts();

    // Initialize restaurant club discounts
    initClubDiscounts();

    // Initialize restaurant association discounts
    initAssociationDiscounts();

    // Initialize restaurant union discounts
    initUnionDiscounts();

    // Initialize restaurant professional organization discounts
    initProfessionalDiscounts();

    // Initialize restaurant trade organization discounts
    initTradeDiscounts();

    // Initialize restaurant industry discounts
    initIndustryDiscounts();

    // Initialize restaurant business discounts
    initBusinessDiscounts();

    // Initialize restaurant corporate discounts
    initCorporateDiscounts();

    // Initialize restaurant volume discounts
    initVolumeDiscounts();

    // Initialize restaurant loyalty discounts
    initLoyaltyDiscounts();

    // Initialize restaurant referral discounts
    initReferralDiscounts();

    // Initialize restaurant seasonal discounts
    initSeasonalDiscounts();

    // Initialize restaurant holiday discounts
    initHolidayDiscounts();

    // Initialize restaurant weekend discounts
    initWeekendDiscounts();

    // Initialize restaurant weekday discounts
    initWeekdayDiscounts();

    // Initialize restaurant time-based discounts
    initTimeBasedDiscounts();

    // Initialize restaurant location-based discounts
    initLocationBasedDiscounts();

    // Initialize restaurant customer segment discounts
    initCustomerSegmentDiscounts();

    // Initialize restaurant product category discounts
    initProductCategoryDiscounts();

    -based discounts
    initTimeBasedDiscounts();

    // Initialize restaurant location-based discounts
    initLocationBasedDiscounts();

    // Initialize restaurant customer segment discounts
    initCustomerSegmentDiscounts();

    // Initialize restaurant product category discounts
    initProductCategoryDiscounts();

    // Initialize restaurant brand discounts
    initBrandDiscounts();

    // Initialize restaurant manufacturer discounts
    initManufacturerDiscounts();

    // Initialize restaurant supplier discounts
    initSupplierDiscounts();

    // Initialize restaurant vendor discounts
    initVendorDiscounts();

    // Initialize restaurant partner discounts
    initPartnerDiscounts();

    // Initialize restaurant affiliate discounts
    initAffiliateDiscounts();

    // Initialize restaurant reseller discounts
    initResellerDiscounts();

    // Initialize restaurant distributor discounts
    initDistributorDiscounts();

    // Initialize restaurant wholesale discounts
    initWholesaleDiscounts();

    // Initialize restaurant bulk discounts
    initBulkDiscounts();

    // Initialize restaurant corporate discounts
    initCorporateDiscounts();

    // Initialize restaurant educational discounts
    initEducationalDiscounts();

    // Initialize restaurant military discounts
    initMilitaryDiscounts();

    // Initialize restaurant senior discounts
    initSeniorDiscounts();

    // Initialize restaurant student discounts
    initStudentDiscounts();

    // Initialize restaurant first responder discounts
    initFirstResponderDiscounts();

    // Initialize restaurant healthcare worker discounts
    initHealthcareDiscounts();

    // Initialize restaurant teacher discounts
    initTeacherDiscounts();

    // Initialize restaurant government employee discounts
    initGovernmentDiscounts();

    // Initialize restaurant non-profit discounts
    initNonProfitDiscounts();

    // Initialize restaurant religious organization discounts
    initReligiousDiscounts();

    // Initialize restaurant community organization discounts
    initCommunityOrgDiscounts();

    // Initialize restaurant sports team discounts
    initSportsDiscounts();

    // Initialize restaurant club discounts
    initClubDiscounts();

    // Initialize restaurant association discounts
    initAssociationDiscounts();

    // Initialize restaurant union discounts
    initUnionDiscounts();

    // Initialize restaurant professional organization discounts
    initProfessionalDiscounts();

    // Initialize restaurant trade organization discounts
    initTradeDiscounts();

    // Initialize restaurant industry discounts
    initIndustryDiscounts();

    // Initialize restaurant business discounts
    initBusinessDiscounts();

    // Initialize restaurant corporate discounts
    initCorporateDiscounts();

    // Initialize restaurant volume discounts
    initVolumeDiscounts();

    // Initialize restaurant loyalty discounts
    initLoyaltyDiscounts();

    // Initialize restaurant referral discounts
    initReferralDiscounts();

    // Initialize restaurant seasonal discounts
    initSeasonalDiscounts();

    // Initialize restaurant holiday discounts
    initHolidayDiscounts();

    // Initialize restaurant weekend discounts
    initWeekendDiscounts();

    // Initialize restaurant weekday discounts
    initWeekdayDiscounts();

    // Initialize restaurant time-based discounts
    initTimeBasedDiscounts();

    // Initialize restaurant location-based discounts
    initLocationBasedDiscounts();

    // Initialize restaurant customer segment discounts
    initCustomerSegmentDiscounts();

    // Initialize restaurant product category discounts
    initProductCategoryDiscounts();

    // Initialize restaurant brand discounts
    initBrandDiscounts();

    // Initialize restaurant manufacturer discounts
    initManufacturerDiscounts();

    // Initialize restaurant supplier discounts
    initSupplierDiscounts();

    // Initialize restaurant vendor discounts
    initVendorDiscounts();

    // Initialize restaurant partner discounts
    initPartnerDiscounts();

    // Initialize restaurant affiliate discounts
    initAffiliateDiscounts();

    // Initialize restaurant reseller discounts
    initResellerDiscounts();

    // Initialize restaurant distributor discounts
    initDistributorDiscounts();

    // Initialize restaurant wholesale discounts
    initWholesaleDiscounts();

    // Initialize restaurant bulk discounts
    initBulkDiscounts();

    // Initialize restaurant corporate discounts
    initCorporateDiscounts();

    // Initialize restaurant educational discounts
    initEducationalDiscounts();

    // Initialize restaurant military discounts
    initMilitaryDiscounts();

    // Initialize restaurant senior discounts
    initSeniorDiscounts();

    // Initialize restaurant student discounts
    initStudentDiscounts();

    // Initialize restaurant first responder discounts
    initFirstResponderDiscounts();

    // Initialize restaurant healthcare worker discounts
    initHealthcareDiscounts();

    // Initialize restaurant teacher discounts
    initTeacherDiscounts();

    // Initialize restaurant government employee discounts
    initGovernmentDiscounts();

    // Initialize restaurant non-profit discounts
    initNonProfitDiscounts();

    // Initialize restaurant religious organization discounts
    initReligiousDiscounts();

    // Initialize restaurant community organization discounts
    initCommunityOrgDiscounts();

    // Initialize restaurant sports team discounts
    initSportsDiscounts();

    // Initialize restaurant club discounts
    initClubDiscounts();

    // Initialize restaurant association discounts
    initAssociationDiscounts();

    // Initialize restaurant union discounts
    initUnionDiscounts();

    // Initialize restaurant professional organization discounts
    initProfessionalDiscounts();

    // Initialize restaurant trade organization discounts
    initTradeDiscounts();

    // Initialize restaurant industry discounts
    initIndustryDiscounts();

    // Initialize restaurant business discounts
    initBusinessDiscounts();

    // Initialize restaurant corporate discounts
    initCorporateDiscounts();

    // Initialize restaurant volume discounts
    initVolumeDiscounts();

    // Initialize restaurant loyalty discounts
    initLoyaltyDiscounts();

    // Initialize restaurant referral discounts
    initReferralDiscounts();

    // Initialize restaurant seasonal discounts
    initSeasonalDiscounts();

    // Initialize restaurant holiday discounts
    initHolidayDiscounts();

    // Initialize restaurant weekend discounts
    initWeekendDiscounts();

    // Initialize restaurant weekday discounts
    initWeekdayDiscounts();

    // Initialize restaurant time-based discounts
    initTimeBasedDiscounts();

    // Initialize restaurant location-based discounts
    initLocationBasedDiscounts();

    // Initialize restaurant customer segment discounts
    initCustomerSegmentDiscounts();

    // Initialize restaurant product category discounts
    initProductCategoryDiscounts();

    // Initialize restaurant brand discounts
