# strings are arrays

x = 'nitin' #this is same as 
z = "nitin"   #this.both are strings
print(x,type(x))
print(z,type(z))

#now we will see that strings are arrays 
print(x[1])
print(z[4])
print(x[-3]) #in case of negative accessing or indentation starts from -1

#looping through string with a for loop
for z in "nitin" :
    print(z)

#finding the length of string through len function
a = "hello thala anbuden calling"
print(a,len(a))    

#to check if a certain phrase or character is present a string we can use the keyword in
txt = "kerala sarr 100percent literacy sarr"
print("sarr" in txt)
print("dosa" in txt )

#slicing through strings
b = "tohar maiya hai nu"
print(b,b[2:5]) #get the char..s from 2 to 5 ,5 not included
print(b,b[:5])  #if you want from start
print(b,b[2:])  #if you want from end
print(b,b[-5:-2]) #negative indexing starts from end,-2 not included

#modify strings
n = " wahije chod deb"
print(n.upper()) #returns string in upper case
print(n.lower()) #returns string in lower case
print(n.strip()) #removes whitespace from beginning or end
print(n.replace("wa" ,"o")) #replace the string

#to concatinate string 2 methods are there
k = b + n
print(k)

#2nd method
print(b + " " + n)

#python format strings
#create an f string

age = 36
txt = f"my name is piyush, i am {age} years old"
print(txt)

price = 59
fxt = f"the price is {price:.2f} rupees"  #the 2 dots used are termed as modifiers
print(fxt)

#lists in python
mylist = ["apple" , "banana", "papaya", "orange"]
print(mylist,type(mylist))
print(mylist[1])