function updateStreak(user ) {
    try{

        const lastActive = user.lastActiveDate;
        const today = new Date();

        if(!lastActive) {
            user.streak = 1;
        }
        else {

            const diffTime = today - lastActive;
            const diffDays = diffTime / (1000 * 60 * 60* 24);

            if(diffDays === 0){
                return;
            }

            if(diffDays === 1){
                user.streak += 1;
            }
            else {
                user.streak = 1
            }
        }
        
        user.lastActiveDate = today;

        if(user.streak  > user.maxStreak) {
            user.maxStreak = user.streak 
        }

    }catch(err){
        console.log(err)
    }
}

module.exports = { updateStreak }
