//Calling Global ahh Variables into Existence of the Subliminal Space that is pj5s
let headSize
let noseSize

let eyeXSize
let eyeYSize
let eyeXPosR
let eyeYPosR
let eyeXPosL
let eyeYPosL

let tongueXSize
let tongueYSize
let tongueYPos

let mouthSize

//i used claude to assist me in the syntax of an if,then statement for the BLAH random function
let blahX
let blahY
let blahVisible = false //when the program starts, BLAHH is NOT visible (hense the false)

let responsiveGreen = 50
let responsiveBlue = 50
let responsiveRed = 50
let r, g, b, x, y

function setup() {
	let cnv = createCanvas(400, 400);
	cnv.parent('BLAHHH_p5Sketch');  // matches the div's id
}


function draw() {
	background(0, 119, 182);

	//HEAD & EARS
		push()
		
			//the map function is saying: "take the mouse's Y position, which goes from 0 to 400 (canvas width), and convert it to a number from 0 to 255."
			
			responsiveRed = map(mouseY, 200, height, 100, 250, true);
			responsiveGreen = map(mouseY, 200, height, 150, 170, true);  //map(value, start1, stop1, start2, stop2, [withinBounds])
			responsiveBlue = map(mouseY, 200, height, 255, 210, true);
	
	
			headSize = map(mouseY, 200, height, 170, 370, true); //mapping x size of headianna 
			
			earSize = map(mouseY, 180, 400, 30, 100, true);
			earRXPos = map(mouseY, 200, height, 113, 13, true);
			earLXPos = map(mouseY, 200, height, 287, 387, true);	
		

			//drawing the head
			fill(responsiveRed, responsiveGreen, responsiveBlue);
			noStroke();
			ellipse(width/2, height/2, headSize, headSize/2);  //x, y, w, h

			//drawing the ears
			ellipse(earRXPos, height/2, earSize); //R Ear
			ellipse(earLXPos, height/2, earSize); //L Ear

		pop()

	
	//NOSE
		push()
			responsiveRed = map(mouseY, 200, height, 93, 250, true);
			responsiveGreen = map(mouseY, 200, height, 144, 151, true);  //map(value, start1, stop1, start2, stop2, [withinBounds])
			responsiveBlue = map(mouseY, 200, height, 254, 198, true);
	
			noseSize = map(mouseY, 200, height, 15, 40, true);
			
			fill(responsiveRed, responsiveGreen, responsiveBlue);
			noStroke();

			//IT WAS THIS LINE WHERE I REMEMBERED I COULD DO MATH INSTEAD OF INDIVIDUALLY MAPPING THE X/Y POSITIONS TO ACHIEVE SQUISH EFFECT #bruhbutton
			ellipse(width/2, height/2, noseSize, noseSize/2) 
		pop()

	
	//EYE R
		push()
	
				//mapping right Eye Color, Size & Movement
				responsiveRed = map(mouseY, 200, height, 103, 255, true);
				responsiveGreen = map(mouseY, 200, height, 130, 240, true);  //map(value, start1, stop1, start2, stop2, [withinBounds])
				responsiveBlue = map(mouseY, 200, height, 254, 255, true);
		
				eyeXSize = map(mouseY, 200, height, 40, 150, true); //map(value, start1, stop1, start2, stop2, [withinBounds])
				eyeYSize = map(mouseY, 200, height, 5, 150, true); //map(value, start1, stop1, start2, stop2, [withinBounds])
	
				eyeXPosR = map(mouseY, 200, height, 150, 60, true); //mapping the x position of the right eyeianna 
				eyeYPosR = map(mouseY, 200, height, 190, 150, true); //mapping the x position of the right eyeianna 
				
				//drawing R Eye White
				fill(responsiveRed, responsiveGreen, responsiveBlue);
				noStroke();
				ellipse(eyeXPosR, eyeYPosR, eyeXSize, eyeYSize); // x,y,w,h
	
		pop()

	
	//EYE L
		push()
				//mapping left Eye Color, Size & Movement
				responsiveRed = map(mouseY, 200, height, 103, 255, true);
				responsiveGreen = map(mouseY, 200, height, 130, 240, true);  //map(value, start1, stop1, start2, stop2, [withinBounds])
				responsiveBlue = map(mouseY, 200, height, 254, 255, true);
		
				eyeXSize = map(mouseY, 200, height, 40, 150, true); //map(value, start1, stop1, start2, stop2, [withinBounds])
				eyeYSize = map(mouseY, 200, height, 5, 150, true); //map(value, start1, stop1, start2, stop2, [withinBounds])
				
				eyeXPosL = map(mouseY, 200, height, 250, 340, true); //mapping the x position of the right eyeianna 
				eyeYPosL = map(mouseY, 200, height, 190, 150, true); //mapping the x position of the right eyeianna 
				
				//drawing L Eye White
				fill(responsiveRed, responsiveGreen, responsiveBlue);
				noStroke();
				ellipse(eyeXPosL, eyeYPosL, eyeXSize, eyeYSize); // x,y,w,h
	
		pop()

	
		//IRIS
		push()
				//mapping Iris Color & Size 
				responsiveRed = map(mouseY, 200, height, 214, 253, true);
				responsiveGreen = map(mouseY, 200, height, 226, 216, true);  //map(value, start1, stop1, start2, stop2, [withinBounds])
				responsiveBlue = map(mouseY, 200, height, 255, 245, true);
	
				irisSize = map(mouseY, 200, height, 0, 100, true); //map(value, start1, stop1, start2, stop2, [withinBounds]) 
		
				//drawing Iris
				fill(responsiveRed, responsiveGreen, responsiveBlue);
				noStroke();
				ellipse(eyeXPosR+3, eyeYPosR +5, irisSize); // x,y,w,h
				ellipse(eyeXPosL-3, eyeYPosL +5, irisSize); // x,y,w,h

		
		pop()

		//PUPILS
		push()
				//mapping Pupils Color & Size

				pupilSize = map(mouseY, 200, height, 0, 100, true); //map(value, start1, stop1, start2, stop2, [withinBounds]) 
		
				//drawing pupil
				fill(255);
				noStroke();
				ellipse(eyeXPosR+3, eyeYPosR +5, pupilSize/4); // x,y,w,h
				ellipse(eyeXPosL-3, eyeYPosL +5, pupilSize/4); // x,y,w,h

		
		pop()

		//SHINIES
		push()
				//mapping Shinies Size & Movement(position)
				shinieSize = map(mouseY, 200, height, 0, 10, true);
	
				shinieXPosR = map(mouseY, 200, height, 150, 15, true); //map(value, start1, stop1, start2, stop2, [withinBounds]) 
				shinieYPosR = map(mouseY, 200, height, 190, 110, true);
				
				shinieXPosL = map(mouseY, 200, height, 250, 385, true); //map(value, start1, stop1, start2, stop2, [withinBounds]) 
				shinieYPosL = map(mouseY, 200, height, 190, 110, true);
	
				//drawing shinies
				fill(255);
				noStroke();
				ellipse(shinieXPosR, shinieYPosR, shinieSize); // x,y,w,h
				ellipse(shinieXPosL, shinieYPosL, shinieSize); // x,y,w,h
		
		pop()

	//MOUTH
		push()
	
			responsiveRed = map(mouseY, 200, height, 103, 255, true);
			responsiveGreen = map(mouseY, 200, height, 130, 150, true);  //map(value, start1, stop1, start2, stop2, [withinBounds])
			responsiveBlue = map(mouseY, 200, height, 254, 202, true);
	
			mouthSize = map(mouseY, 200, height, 0, 120, true);
			mouthYPos = map(mouseY, 200, height, 215, 250, true);  
		

			//drawing the mouth
			fill(responsiveRed, responsiveGreen, responsiveBlue);
			stroke(responsiveRed, 150, 200);
			strokeWeight(7);
			ellipse(width/2, mouthYPos, mouthSize*2, mouthSize/2);
	
		pop()
	
	//TONGUE
		push()
				//mapping TONGUE Color, Size & Movement
				responsiveRed = map(mouseY, 200, height, 103, 255, true);
				responsiveGreen = map(mouseY, 200, height, 130, 191, true);  //map(value, start1, stop1, start2, stop2, [withinBounds])
				responsiveBlue = map(mouseY, 200, height, 254, 222 , true);
	 
	
				tongueXSize = map(mouseY, 200, height, 20, 150, true);
				tongueYSize = map(mouseY, 200, height, 10, 350, true);
    
				tongueYPos = map(mouseY, 200, height, 215, 240, true);
				
				//drawing the tongue 
				fill(responsiveRed, responsiveGreen, responsiveBlue);
				noStroke();
				arc(width/2, tongueYPos, tongueXSize, tongueYSize, 0, PI); // x, y, width, height, startAngle, endAngle
	
		pop()

	// BLAHHH
	push()
		responsiveRed = map(mouseY, 200, height, 255, 103, true);
		responsiveGreen = map(mouseY, 200, height, 191, 130, true);  //map(value, start1, stop1, start2, stop2, [withinBounds])
		responsiveBlue = map(mouseY, 200, height, 222, 254, true);
	
		if (mouseY >= 200 && mouseY <= 400) {
			if (blahVisible) {
				fill(responsiveRed, responsiveGreen, responsiveBlue);
				textSize(100);
				text("BLAHHH", blahX, blahY);
			}
		}
	
		// ERASE
		if (mouseY >= 0 && mouseY < 200) {
			blahVisible = false;
		}
	pop()
}

//Random Key Pressed = BLAHH
////note use of ChatGPT to help with debugging syntax structure

function keyPressed() {
	if (key === ' ' && mouseY >= 200 && mouseY <= 400) {
		blahX = random(-100, width);
		blahY = random(-50, height+50); 
		blahVisible = true;
	}}