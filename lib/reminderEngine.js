export function getUpcomingReminders(subscriptions) {
    const today = new Date();
    const todayDateOnly = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );
  
    const reminders = [];
  
    subscriptions.forEach((sub) => {
      if (!sub.reminderEnabled || !sub.renewalDate) return;
  
      let renewalDateOnly;
  
      // ✅ Case 1: Firestore Timestamp
      if (typeof sub.renewalDate === "object" && sub.renewalDate.toDate) {
        const d = sub.renewalDate.toDate();
        renewalDateOnly = new Date(
          d.getFullYear(),
          d.getMonth(),
          d.getDate()
        );
      }
  
      // ✅ Case 2: String "YYYY-MM-DD"
      else if (typeof sub.renewalDate === "string") {
        const [year, month, day] = sub.renewalDate.split("-").map(Number);
        renewalDateOnly = new Date(year, month - 1, day);
      }
  
      // ❌ Unknown format → skip safely
      else {
        return;
      }
  
      const diffTime = renewalDateOnly - todayDateOnly;
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
  
      if (diffDays === 7) {
        reminders.push(`Your ${sub.name} renews in 7 days`);
      } else if (diffDays === 1) {
        reminders.push(`Your ${sub.name} renews tomorrow`);
      } else if (diffDays === 0) {
        reminders.push(`Your ${sub.name} renews today`);
      }
    });
  
    return reminders;
  }
  