#include<stdio.h>
int main ()
{
  int qty,choice,i;
  char name[50];
  float price,amount,total=0;
  printf("\t----------'THE COZY CORNER'----------\n");
  printf("Costumer name:\t");
  scanf("%49s", name);
  printf("\n");
  printf("\t\tWELCOME, %s!\n", name);
  printf("\t-------MENU-------\n");
  printf("\tNo.\tProduct name\tPrice (₹)\n\t1\tCat Notebook\t\t80\n\t2\tPastel Gel Pen\t\t25\n");
  printf("\t3\tBunny Keychain\t\t60\n\t4\tPink Scrunchie\t\t40\n\t5\tFlower Hair Clip\t50\n");
  printf("\t6\tMini Teddy Plushie\t150\n\t7\tCute Sticker Pack\t30\n\t8\tAesthetic Bookmark\t35\n");
printf("\t9\tPhone Charm\t\t\t90\n\t10\tMini Photo Frame\t120\n\t11\tHeart Bracelet\t\t70\n");
   while(1)
    {
        printf("\nSelect item: ");
        scanf("%d", &choice);
        if(choice == 0)
{
    break;
} 

        switch(choice)
        {
           
            case 1:
                printf("Product: Cat Notebook\n");
                price = 80;
                break;

            case 2:
                printf("Product: Pastel Gel Pen\n");
                price = 25;
                break;

            case 3:
                printf("Product: Bunny Keychain\n");
                price = 60;
                break;

            case 4:
                printf("Product: Pink Scrunchie\n");
                price = 40;
                break;

            case 5:
                printf("Product: Flower Hair Clip\n");
                price = 50;
                break;

            case 6:
                printf("Product: Mini Teddy Plushie\n");
                price = 150;
                break;

            case 7:
                printf("Product: Cute Sticker Pack\n");
                price = 30;
                break;

            case 8:
                printf("Product: Aesthetic Bookmark\n");
                price = 35;
                break;

            case 9:
                printf("Product: Phone Charm\n");
                price = 90;
                break;

            case 10:
                printf("Product: Mini Photo Frame\n");
                price = 120;
                break;

            case 11:
                printf("Product: Heart Bracelet\n");
                price = 70;
                break;

            default:
                printf("Invalid choice!\n");
                continue;
     
        }

        printf("Price: Rs.%.2f\n", price);

        printf("Quantity: ");
        scanf("%d", &qty);
        if(qty <= 0)
{
    printf("Invalid quantity!\n");
    continue;
}

        amount = qty * price;

        printf("Amount: Rs.%.2f\n", amount);

        total = total + amount;
    }

    printf("\n========== FINAL BILL ==========\n");
    printf("Customer: %s\n", name);
    printf("Total Amount: Rs.%.2f\n", total);
    printf("================================\n");

    printf("Thank you for shopping at THE COZY CORNER!");
return 0;
    
}