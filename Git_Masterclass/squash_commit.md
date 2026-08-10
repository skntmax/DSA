example : 
2f3bcee  (HEAD -> fe1)  f2 commit
22c7737               f1 commit
b79ec32  (release/dev) added release dev


git rebase -i HEAD~2 

Git opens:

pick 22c7737 f1 commit
pick 2f3bcee f2 commit


Change to:

pick 22c7737 f1 commit
squash 2f3bcee f2 commit
Save and exit.


Step 2: Edit commit message

Git will open another editor:

# This is a combination of 2 commits.

f1 commit

f2 commit

Replace with something meaningful, for example:

Combined feature commits

Save and exit.

Result
NEW_COMMIT_HASH  Combined feature commits
b79ec32          added release dev

The two commits become one.

Verify
git log --oneline -2

Expected:

abc1234 Combined feature commits
b79ec32 added release dev
If already pushed

If fe1 has already been pushed to remote:

git push --force-with-lease origin fe1

Use --force-with-lease rather than --force because it's safer.